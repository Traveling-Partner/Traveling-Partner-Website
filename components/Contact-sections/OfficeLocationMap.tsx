"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { OFFICE_ADDRESS, OFFICE_COORDINATES } from "@/lib/officeLocation";

export default function OfficeLocationMap() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const office = L.latLng(...OFFICE_COORDINATES);
    const map = L.map(container, { zoomControl: false, scrollWheelZoom: false })
      .setView(office, 17);
    map.attributionControl.setPrefix(false);
    L.control.zoom({ position: "bottomleft" }).addTo(map);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    L.marker(office, {
      icon: L.icon({
        iconUrl: "/images/ride-map-pickup-pin.png",
        iconSize: [48, 48],
        iconAnchor: [24, 46],
        tooltipAnchor: [0, -45],
      }),
      alt: "Traveling Partner office",
      title: OFFICE_ADDRESS,
    })
      .addTo(map)
      .bindTooltip("Traveling Partner Pvt. Ltd", {
        permanent: true,
        direction: "top",
        className: "office-map-label",
      });

    const resizeObserver = new ResizeObserver(() => map.invalidateSize({ pan: false }));
    resizeObserver.observe(container);
    return () => {
      resizeObserver.disconnect();
      map.remove();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 z-0" aria-label="Map of the Traveling Partner office at Eagle Plaza" />;
}
