"use client";

import Image from "next/image";
import { useContext, useEffect, useRef, useState } from "react";
import { RoutePathContext } from "./route-video-cleanup";

export default function YouTubePlayer({
  title,
  videoId,
}: {
  title: string;
  videoId: string;
}) {
  const pathname = useContext(RoutePathContext);

  return (
    <YouTubePlayerContent
      key={`${pathname ?? ""}:${videoId}`}
      title={title}
      videoId={videoId}
    />
  );
}

function YouTubePlayerContent({
  title,
  videoId,
}: {
  title: string;
  videoId: string;
}) {
  const [started, setStarted] = useState(false);
  const [mobileModalOpen, setMobileModalOpen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const stopPlayback = () => {
      if (iframeRef.current) {
        iframeRef.current.src = "about:blank";
      }
      setStarted(false);
      setMobileModalOpen(false);
    };

    const stopWhenHidden = () => {
      if (document.hidden) {
        stopPlayback();
      }
    };

    window.addEventListener("pagehide", stopPlayback);
    document.addEventListener("visibilitychange", stopWhenHidden);

    return () => {
      window.removeEventListener("pagehide", stopPlayback);
      document.removeEventListener("visibilitychange", stopWhenHidden);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (mobileModalOpen && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!mobileModalOpen && dialog?.open) {
      dialog.close();
    }
  }, [mobileModalOpen]);

  const closeMobilePlayer = () => {
    setMobileModalOpen(false);
    setStarted(false);
  };

  const iframe = started ? (
    <iframe
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      ref={iframeRef}
      referrerPolicy="strict-origin-when-cross-origin"
      src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
      title={`${title} exercise video`}
    />
  ) : null;

  if (mobileModalOpen) {
    return (
      <dialog
        aria-labelledby={`video-dialog-title-${videoId}`}
        className="mobile-video-dialog"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeMobilePlayer();
          }
        }}
        onClose={closeMobilePlayer}
        ref={dialogRef}
      >
        <div className="mobile-video-dialog-header">
          <h2 id={`video-dialog-title-${videoId}`}>{title}</h2>
          <button
            aria-label="Close video"
            className="mobile-video-close"
            onClick={closeMobilePlayer}
            type="button"
          >
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>
        <div className="mobile-video-frame">{iframe}</div>
      </dialog>
    );
  }

  if (started) {
    return (
      <div className="exercise-video">
        {iframe}
      </div>
    );
  }

  return (
    <div className="exercise-video">
      <button
        aria-label={`Play ${title} exercise video`}
        className="youtube-poster"
        onClick={() => {
          setStarted(true);
          setMobileModalOpen(window.matchMedia("(max-width: 760px)").matches);
        }}
        type="button"
      >
        <Image
          alt=""
          className="youtube-thumbnail"
          fill
          loading="lazy"
          sizes="(max-width: 620px) 50vw, (max-width: 1200px) 45vw, 600px"
          src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
          unoptimized
        />
        <span aria-hidden="true" className="youtube-play">
          <svg fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5.3c0-.8.9-1.3 1.6-.9l10 6.1a1.8 1.8 0 0 1 0 3L9.6 19.6c-.7.4-1.6-.1-1.6-.9z" />
          </svg>
        </span>
      </button>
    </div>
  );
}
