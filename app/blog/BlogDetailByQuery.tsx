"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import BlogDetailClient from "./BlogDetailClient";
import { getBlogPath } from "@/lib/blogShare";

/**
 * /blog/detail?id=70: shows the post, then swaps the address bar to /blog/70
 * without reloading. Only /blog/{id} has the post's own link-preview tags, so
 * a link copied from the address bar now previews the post instead of the
 * generic Blog page. If /blog/{id} was not built yet, opening it hits
 * 404.html, which sends the visitor back here (app/not-found.tsx).
 *
 * After the swap the query string is gone, so the id is read from the path
 * and passed to the post directly. A new ?id= (e.g. a related-story link) wins.
 */
export default function BlogDetailByQuery() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const queryId = searchParams.get("id")?.trim() ?? "";
  // After the swap (and on Back/Forward to a swapped entry) the id is in the path.
  const pathId = /^\/blog\/(\d+)\/?$/.exec(pathname ?? "")?.[1] ?? "";
  const id = queryId || pathId;

  useEffect(() => {
    if (!/^\d+$/.test(id) || Number(id) <= 0) return;
    const target = `${getBlogPath(id)}${window.location.hash}`;
    if (window.location.pathname + window.location.hash === target) return;
    window.history.replaceState(window.history.state, "", target);
  }, [id]);

  return <BlogDetailClient blogId={id || undefined} />;
}
