"use client";

import { useEffect, useRef, useState } from "react";
import { fetchRideLocationJson } from "@/lib/rideLocation/http";
import { viewFromCurrent, viewFromSnapshot, viewFromSocket } from "@/lib/rideLocation/parse";
import type {
  RideLocationConnection,
  RideLocationCurrentData,
  RideLocationPageState,
  RideLocationSnapshotData,
  RideLocationSocketMessage,
  RideLocationViewData,
} from "@/lib/rideLocation/types";
import {
  CLOSE_EXPIRED_OR_ENDED,
  CLOSE_INVALID_LINK,
  CLOSE_MISSING_TOKEN,
  LINK_NO_LONGER_ACTIVE,
} from "@/lib/rideLocation/types";
import {
  buildRideLocationCurrentUrl,
  getRideLocationApiOrigin,
  buildRideLocationSnapshotUrl,
  buildRideLocationSocketUrl,
} from "@/lib/rideLocation/urls";

const POLL_MS = 5000;
const RECONNECT_BASE_MS = 1000;
const RECONNECT_MAX_MS = 8000;
const WS_RETRY_WHILE_POLLING_MS = 12000;
const CONNECT_GIVE_UP_MS = 15000;

function isInactiveHttp(statusCode: number): boolean {
  return statusCode === 404 || statusCode === 403;
}

function closeKind(code: number): "invalid" | "expired" | null {
  if (code === CLOSE_EXPIRED_OR_ENDED) return "expired";
  if (code === CLOSE_INVALID_LINK || code === CLOSE_MISSING_TOKEN) return "invalid";
  if (code >= 4000) return "invalid";
  return null;
}

function pageStateFromData(data: RideLocationViewData): RideLocationPageState {
  if (data.status === "cancelled") return "cancelled";
  if (data.status === "completed") return "completed";
  if (data.status === "ended") return "ended";
  return "live";
}

function isTerminalPageState(state: RideLocationPageState): boolean {
  return state === "ended" || state === "completed" || state === "cancelled";
}

/**
 * Handoff flow: snapshot once on load → open WebSocket for live updates.
 * Poll GET /current only when WebSockets are blocked / fail.
 */
export function useRideLocation(token: string | null, enabled = true) {
  const [pageState, setPageState] = useState<RideLocationPageState>("connecting");
  const [data, setData] = useState<RideLocationViewData | null>(null);
  const [connection, setConnection] = useState<RideLocationConnection>("connecting");
  const [closeReason, setCloseReason] = useState<string | null>(null);

  const dataRef = useRef<RideLocationViewData | null>(null);
  const openedRef = useRef(false);
  const terminalRef = useRef(false);
  const pollTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wsRetryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const attemptRef = useRef(0);
  const pollingRef = useRef(false);

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    if (!token) {
      setPageState("invalid");
      setCloseReason(LINK_NO_LONGER_ACTIVE);
      return;
    }

    const normalized = token.trim().toLowerCase();
    if (normalized === "demo" || normalized === "demo-active" || normalized === "demo-bike") {
      const bike = normalized === "demo-bike";
      setData({
        rideId: 181,
        partnerId: 36,
        latitude: 31.5204,
        longitude: 74.3587,
        heading: 0,
        sharingActive: true,
        rideStatus: "RIDE_STARTED",
        status: "live",
        partnerName: "Ayesha Khan",
        partnerPhoto: null,
        driverId: 50,
        driverName: "Bilal Ahmed",
        driverPhoto: null,
        driverRating: 4.8,
        vehicleMake: bike ? "Honda" : "Toyota",
        vehicleModel: bike ? "CD 70" : "Corolla",
        vehiclePlate: bike ? "LEB-5678" : "LEA-1234",
        vehicleColor: bike ? "Red" : "White",
        vehicleKind: bike ? "motorcycle" : "car",
        pickupLatitude: 31.5204,
        pickupLongitude: 74.3587,
        pickupAddress: "Gulberg, Lahore",
        dropoffLatitude: 31.5225,
        dropoffLongitude: 74.352,
        dropoffAddress: "Gulberg II, Lahore",
        etaMinutes: 13,
        passengerFirstName: "Ayesha",
        lastUpdatedAt: Date.now(),
      });
      setPageState("live");
      setConnection("live");
      setCloseReason(null);
      return;
    }

    let cancelled = false;
    let socket: WebSocket | null = null;
    terminalRef.current = false;
    openedRef.current = false;
    pollingRef.current = false;
    attemptRef.current = 0;
    setPageState("connecting");
    setConnection("connecting");
    setCloseReason(null);
    setData(null);
    dataRef.current = null;

    const clearTimers = () => {
      if (pollTimerRef.current) {
        clearInterval(pollTimerRef.current);
        pollTimerRef.current = null;
      }
      if (reconnectTimerRef.current) {
        clearTimeout(reconnectTimerRef.current);
        reconnectTimerRef.current = null;
      }
      if (wsRetryTimerRef.current) {
        clearTimeout(wsRetryTimerRef.current);
        wsRetryTimerRef.current = null;
      }
    };

    const applyView = (next: RideLocationViewData) => {
      if (cancelled) return;
      dataRef.current = next;
      setData(next);
      const nextState = pageStateFromData(next);
      setPageState(nextState);
      if (isTerminalPageState(nextState)) {
        terminalRef.current = true;
        clearTimers();
        try {
          socket?.close();
        } catch {
          /* ignore */
        }
      }
    };

    const applySocketPayload = (raw: string) => {
      let parsed: RideLocationSocketMessage;
      try {
        parsed = JSON.parse(raw) as RideLocationSocketMessage;
      } catch {
        return;
      }
      const data =
        parsed?.data && typeof parsed.data === "object"
          ? parsed.data
          : parsed && typeof parsed === "object" && ("latitude" in parsed || "rideId" in parsed)
            ? (parsed as RideLocationSocketMessage["data"])
            : null;
      if (!data) return;
      if (parsed?.type && parsed.type !== "RIDE_LOCATION_UPDATE") return;
      applyView(viewFromSocket(data, dataRef.current));
    };

    const stopPolling = () => {
      pollingRef.current = false;
      if (pollTimerRef.current) {
        clearInterval(pollTimerRef.current);
        pollTimerRef.current = null;
      }
      if (wsRetryTimerRef.current) {
        clearTimeout(wsRetryTimerRef.current);
        wsRetryTimerRef.current = null;
      }
    };

    const markInactiveLink = (message?: string | null) => {
      terminalRef.current = true;
      clearTimers();
      setPageState("invalid");
      setCloseReason(message?.trim() || LINK_NO_LONGER_ACTIVE);
      setConnection("connecting");
    };

    const pollOnce = async () => {
      const current = await fetchRideLocationJson<RideLocationCurrentData>(
        buildRideLocationCurrentUrl(token)
      );
      if (cancelled || terminalRef.current) return;

      if (!current.ok) {
        if (isInactiveHttp(current.statusCode)) {
          markInactiveLink(current.message);
        }
        return;
      }

      applyView(viewFromCurrent(current.data, dataRef.current));
    };

    const scheduleWsRetry = () => {
      if (cancelled || terminalRef.current || wsRetryTimerRef.current) return;
      wsRetryTimerRef.current = setTimeout(() => {
        wsRetryTimerRef.current = null;
        if (cancelled || terminalRef.current) return;
        openedRef.current = false;
        connectSocket();
      }, WS_RETRY_WHILE_POLLING_MS);
    };

    const startPolling = async () => {
      if (cancelled || terminalRef.current || pollingRef.current) return;
      pollingRef.current = true;
      setConnection("polling");

      await pollOnce();
      if (cancelled || terminalRef.current) return;

      pollTimerRef.current = setInterval(() => {
        void pollOnce();
      }, POLL_MS);

      scheduleWsRetry();
    };

    const connectSocket = () => {
      if (cancelled || terminalRef.current) return;

      try {
        socket = new WebSocket(buildRideLocationSocketUrl(token));
      } catch {
        void startPolling();
        return;
      }

      if (!pollingRef.current) {
        setConnection(openedRef.current ? "reconnecting" : "connecting");
      }

      socket.onopen = () => {
        if (cancelled) return;
        openedRef.current = true;
        attemptRef.current = 0;
        stopPolling();
        setConnection("live");
      };

      socket.onmessage = (event) => {
        if (cancelled) return;
        const apply = (raw: string) => {
          applySocketPayload(raw);
          if (!terminalRef.current) setConnection("live");
        };
        if (typeof event.data === "string") {
          apply(event.data);
          return;
        }
        if (event.data instanceof Blob) {
          void event.data.text().then((raw) => {
            if (!cancelled) apply(raw);
          });
        }
      };

      socket.onclose = (event) => {
        if (cancelled || terminalRef.current) return;

        const kind = closeKind(event.code);
        if (kind) {
          terminalRef.current = true;
          clearTimers();
          setPageState(kind);
          setCloseReason(
            event.reason?.trim() ||
              (kind === "expired" ? LINK_NO_LONGER_ACTIVE : LINK_NO_LONGER_ACTIVE)
          );
          setConnection("connecting");
          return;
        }

        if (openedRef.current && dataRef.current && pageStateFromData(dataRef.current) === "live") {
          setConnection("reconnecting");
          const delay = Math.min(
            RECONNECT_MAX_MS,
            RECONNECT_BASE_MS * 2 ** attemptRef.current
          );
          attemptRef.current += 1;
          reconnectTimerRef.current = setTimeout(connectSocket, delay);
          return;
        }

        if (pollingRef.current) {
          scheduleWsRetry();
          return;
        }

        void startPolling();
      };

      socket.onerror = () => {
        // onclose follows; don't log — the URL contains the token.
      };
    };

    const bootstrap = async () => {
      // No ride API for this website host (e.g. local without
      // NEXT_PUBLIC_API_BASE_URL): make no request, never fall back to production.
      if (!getRideLocationApiOrigin()) {
        console.error("Ride location API origin is not configured for this host.");
        markInactiveLink(LINK_NO_LONGER_ACTIVE);
        return;
      }

      // 1) Snapshot once — draw the page before live frames arrive
      const snapshot = await fetchRideLocationJson<RideLocationSnapshotData>(
        buildRideLocationSnapshotUrl(token)
      );
      if (cancelled) return;

      if (!snapshot.ok) {
        if (isInactiveHttp(snapshot.statusCode)) {
          markInactiveLink(snapshot.message);
          return;
        }
        // Non-404: still try WS / polling; page stays connecting until data arrives
      } else {
        applyView(viewFromSnapshot(snapshot.data, null));
        if (terminalRef.current) return;
      }

      // 2) WebSocket for live GPS (immediate frame on open, then each ping)
      connectSocket();

      window.setTimeout(() => {
        if (cancelled || terminalRef.current || dataRef.current) return;
        markInactiveLink(LINK_NO_LONGER_ACTIVE);
      }, CONNECT_GIVE_UP_MS);
    };

    void bootstrap();

    return () => {
      cancelled = true;
      terminalRef.current = true;
      clearTimers();
      try {
        socket?.close();
      } catch {
        /* ignore */
      }
    };
  }, [token, enabled]);

  return { pageState, data, connection, closeReason };
}
