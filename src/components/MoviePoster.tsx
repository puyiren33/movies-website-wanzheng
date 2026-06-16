"use client";

import { useState } from "react";

interface MoviePosterProps {
  src: string;
  alt: string;
  fallback: string;
}

export default function MoviePoster({ src, alt, fallback }: MoviePosterProps) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <div className="aspect-[2/3] rounded-xl overflow-hidden bg-zinc-900 relative shadow-[0_0_40px_-12px_rgba(201,168,76,0.12)] group">
      <div className="absolute inset-0 flex items-center justify-center text-8xl font-display font-bold text-zinc-700 select-none">
        {fallback}
      </div>
      {!imgErr && (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={() => setImgErr(true)}
        />
      )}
    </div>
  );
}
