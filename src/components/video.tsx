'use client';

import React, { useEffect, useRef, useState } from 'react';

interface VideoEmbedProps {
  videoId?: string;
  title?: string;
}

const DEFAULT_VIDEO_ID = 'ux5jJgNkslE';

// Silent 15-second loop cut from the YouTube video (0:19.5 to 0:35), plus its first frame as the poster
const PREVIEW_SRC = '/watch-action/preview.mp4';
const PREVIEW_POSTER = '/watch-action/poster.webp';

// Silent looping preview with a play button; the YouTube player loads only after a click, so the page ships no player script and the video plays with sound
export default function VideoEmbed({
  videoId = DEFAULT_VIDEO_ID,
  title = 'Watch CodeMate in Action',
}: VideoEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const previewRef = useRef<HTMLVideoElement>(null);

  // Plays the preview only while it is on screen, so it downloads late and stops using the CPU once scrolled past; reduced-motion visitors keep the poster
  useEffect(() => {
    const video = previewRef.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // play() rejects when the browser blocks autoplay (for example in battery saver); the poster then stays, which is fine
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [isPlaying]);

  if (isPlaying) {
    return (
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        // YouTube refuses to play (Error 153) without the site's origin as referrer, and the server's same-origin header would strip it
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group absolute inset-0 h-full w-full cursor-pointer overflow-hidden bg-black"
    >
      {/* Muted, looping and inline so browsers allow it to play without a click; preload none keeps the 1.2 MB clip off the initial page load */}
      <video
        ref={previewRef}
        src={PREVIEW_SRC}
        poster={PREVIEW_POSTER}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark rounded-square play button with an outlined triangle; it grows slightly on hover and presses in on click */}
      <span className="absolute left-1/2 top-1/2 grid size-16 sm:size-[76px] lg:size-[88px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[22%] border border-white/10 bg-[#1d1c1b] shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95 motion-reduce:transition-none">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinejoin="round"
          className="w-[36%] translate-x-[6%]"
        >
          <path d="M5 2.5 L20.5 12 L5 21.5 Z" />
        </svg>
      </span>
    </button>
  );
}
