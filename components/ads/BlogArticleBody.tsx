"use client";

import { Fragment, useEffect, useState } from "react";
import AdSlot from "@/components/ads/AdSlot";

type BlogArticleBodyProps = {
  html: string;
  className?: string;
};

export default function BlogArticleBody({ html, className = "" }: BlogArticleBodyProps) {
  const [sections, setSections] = useState<{ source: string; parts: string[] }>();

  useEffect(() => {
    const template = document.createElement("template");
    template.innerHTML = html;

    // Split between complete top-level elements so lists, tables and wrapped
    // markup stay intact.
    const boundaries = Array.from(template.content.children).filter(
      (element) => element.tagName === "P" && element.textContent?.trim(),
    );
    if (boundaries.length < 3) {
      setSections(undefined);
      return;
    }

    const breakCount = boundaries.length >= 9 ? 3 : 2;
    const breaks = new Set(
      Array.from({ length: breakCount }, (_, index) =>
        boundaries[Math.floor((index + 1) * boundaries.length / (breakCount + 1)) - 1],
      ),
    );

    const parts: string[] = [];
    let section = document.createElement("div");
    for (const node of Array.from(template.content.childNodes)) {
      section.append(node);
      if (node instanceof Element && breaks.has(node)) {
        parts.push(section.innerHTML);
        section = document.createElement("div");
      }
    }
    parts.push(section.innerHTML);
    setSections({ source: html, parts });
  }, [html]);

  if (sections?.source !== html) {
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return (
    <div className={className}>
      {sections.parts.map((part, index) => (
        <Fragment key={index}>
          <div dangerouslySetInnerHTML={{ __html: part }} />
          {index < sections.parts.length - 1 ? <AdSlot placement="blogArticle" /> : null}
        </Fragment>
      ))}
    </div>
  );
}
