"use client";

import { useState } from "react";

type PanelistAvatarProps = {
  src: string;
  name: string;
  sizeClassName?: string;
};

export function PanelistAvatar({
  src,
  name,
  sizeClassName = "h-8 w-8",
}: PanelistAvatarProps) {
  const [imageSrc, setImageSrc] = useState(src);

  return (
    <img
      src={imageSrc}
      alt={`Portrait of ${name}`}
      width={48}
      height={48}
      loading="lazy"
      onError={() => setImageSrc("/panelists/placeholder.svg")}
      className={`${sizeClassName} shrink-0 rounded-full border border-(--line-subtle) object-cover bg-(--color-ivory)`}
    />
  );
}
