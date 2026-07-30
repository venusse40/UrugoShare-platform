"use client";

import { useState } from "react";
import Image from "next/image";

interface AvatarProps {
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  className?: string;
  fallback?: string;
}

const sizeMap = {
  sm: { px: 28, cls: "w-7 h-7 text-xs" },
  md: { px: 40, cls: "w-10 h-10 text-sm" },
  lg: { px: 56, cls: "w-14 h-14 text-base" },
  xl: { px: 80, cls: "w-20 h-20 text-lg" },
  "2xl": { px: 112, cls: "w-28 h-28 text-xl" },
};

export default function Avatar({
  src,
  alt,
  size = "md",
  className = "",
  fallback,
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const { px, cls } = sizeMap[size];

  const initials = fallback
    ? fallback
    : alt
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

  const showImage = src && !imgError;

  return (
    <div
      className={`relative rounded-full overflow-hidden bg-urugo-teal-100 dark:bg-urugo-teal-900/40 flex items-center justify-center flex-shrink-0 ${cls} ${className}`}
    >
      {showImage ? (
        <Image
          src={src}
          alt={alt}
          width={px}
          height={px}
          className="object-cover w-full h-full"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="font-semibold text-urugo-teal-700 dark:text-urugo-teal-300">
          {initials}
        </span>
      )}
    </div>
  );
}