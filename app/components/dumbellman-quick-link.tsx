"use client";

import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { RoutePathContext } from "./route-video-cleanup";

const prompts = [
  {
    full: "Need assistance? Ask Dumbellman",
    compact: "Need help? Ask Dumbellman",
  },
  {
    full: "Workout questions? Ask Dumbellman",
    compact: "Workout Qs? Ask Dumbellman",
  },
  {
    full: "Need form tips? Ask Dumbellman",
    compact: "Form tips? Ask Dumbellman",
  },
  {
    full: "Looking for advice? Ask Dumbellman",
    compact: "Want advice? Ask Dumbellman",
  },
];

export default function DumbellmanQuickLink() {
  const pathname = useContext(RoutePathContext);
  const [promptIndex, setPromptIndex] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    if (pathname === "/dumbellman") {
      return;
    }

    let transitionTimer: number | undefined;
    const rotationTimer = window.setInterval(() => {
      setIsLeaving(true);
      transitionTimer = window.setTimeout(() => {
        setPromptIndex((index) => (index + 1) % prompts.length);
        setIsLeaving(false);
      }, 260);
    }, 3_000);

    return () => {
      window.clearInterval(rotationTimer);
      if (transitionTimer !== undefined) {
        window.clearTimeout(transitionTimer);
      }
    };
  }, [pathname]);

  if (pathname === "/dumbellman") {
    return null;
  }

  return (
    <Link
      aria-label="Ask Dumbellman"
      className="dumbellman-quick-link"
      href="/dumbellman"
      title="Ask Dumbellman"
    >
      <span aria-hidden="true" className="dumbellman-quick-link-icon">
        <svg fill="none" viewBox="0 0 24 24">
          <path
            d="M3 9v6m4-9v12m10-12v12m4-9v6M7 12h10"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
      </span>
      <span aria-hidden="true" className="dumbellman-quick-link-window">
        <span
          className={`dumbellman-quick-link-prompt${isLeaving ? " is-leaving" : ""}`}
          key={promptIndex}
        >
          <span className="dumbellman-quick-link-full">
            {prompts[promptIndex].full}
          </span>
          <span className="dumbellman-quick-link-compact">
            {prompts[promptIndex].compact}
          </span>
        </span>
      </span>
      <svg
        aria-hidden="true"
        className="dumbellman-quick-link-arrow"
        fill="none"
        viewBox="0 0 20 20"
      >
        <path
          d="M5 10h10m-4-4 4 4-4 4"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
        />
      </svg>
    </Link>
  );
}
