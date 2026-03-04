"use client";

import DOMPurify from "dompurify";
import { useMemo } from "react";

interface SanitizedHtmlProps {
  html: string;
  className?: string;
  as?: "div" | "span" | "p";
}

/**
 * Renders HTML content safely using DOMPurify to prevent XSS attacks.
 * Use this instead of dangerouslySetInnerHTML for any user-supplied or
 * external API content (e.g., Printify product descriptions).
 */
export function SanitizedHtml({ html, className, as: Tag = "div" }: SanitizedHtmlProps) {
  const sanitized = useMemo(() => {
    if (typeof window === "undefined") return html;
    return DOMPurify.sanitize(html, {
      ALLOWED_TAGS: [
        "p", "br", "b", "strong", "i", "em", "u", "s", "del",
        "h1", "h2", "h3", "h4", "h5", "h6",
        "ul", "ol", "li",
        "a", "span", "div",
        "table", "thead", "tbody", "tr", "th", "td",
        "blockquote", "pre", "code", "hr", "sup", "sub",
      ],
      ALLOWED_ATTR: ["href", "target", "rel", "class", "style"],
      ALLOW_DATA_ATTR: false,
      ADD_ATTR: ["rel"],
      FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "input"],
    });
  }, [html]);

  return (
    <Tag
      className={className}
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  );
}
