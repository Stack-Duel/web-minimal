"use client";

import Image from "next/image";
import { useState } from "react";
import duelDemo from "@/public/demo/duel-demo.png";

const description =
  "A live Stack Duel match: two players racing to solve the same coding problem, judged instantly";

export function DuelVideo() {
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return (
      <Image
        src={duelDemo}
        alt={description}
        sizes="(min-width: 1152px) 1120px, 100vw"
        className="h-auto w-full"
      />
    );
  }

  return (
    <video
      className="h-auto w-full"
      width={duelDemo.width}
      height={duelDemo.height}
      poster={duelDemo.src}
      aria-label={description}
      autoPlay
      muted
      loop
      playsInline
    >
      <source
        src="/demo/duel-demo-video.mp4"
        type="video/mp4"
        onError={() => setHasFailed(true)}
      />
    </video>
  );
}
