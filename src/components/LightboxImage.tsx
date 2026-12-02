import { useState } from "react";
import { Maximize2 } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

interface Props {
  src: string;
  alt: string;
  className?: string;
}

export default function LightboxImage({ src, alt, className }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="relative">
        <img
          src={src}
          alt={alt}
          className={`cursor-zoom-in ${className ?? ""}`}
          onClick={() => setOpen(true)}
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Agrandir l’image"
          title="Agrandir l’image"
          className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-xl border border-white/80 bg-black/60 text-white shadow-md backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-3 focus-visible:outline-white focus-visible:outline-offset-2 motion-reduce:transition-none"
        >
          <Maximize2 size={17} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={[{ src, alt }]}
      />
    </>
  );
}
