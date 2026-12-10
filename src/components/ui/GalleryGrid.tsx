"use client";

import { useRef, useState } from "react";
import Image from "next/image";

import {
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";

import type { GalleryImage } from "@/types/gallery";

type GalleryGridProps = {
  images: readonly GalleryImage[];
};

export function GalleryGrid({
  images,
}: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const activeImage = images[activeIndex];

  function openGallery(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  function closeGallery() {
    dialogRef.current?.close();
  }

  function restoreGalleryFocus() {
    triggerRef.current?.focus({ preventScroll: true });
    triggerRef.current = null;
  }

  function showPrevious() {
    setActiveIndex(
      (previous) =>
        (previous - 1 + images.length) % images.length
    );
  }

  function showNext() {
    setActiveIndex(
      (previous) => (previous + 1) % images.length
    );
  }

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="mt-12">

      {/* Gallery grid */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">

        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            aria-label={`${image.category} ${image.title}. Ampliar imagen`}
            aria-haspopup="dialog"
            onClick={(event) => openGallery(index, event.currentTarget)}
            className="group relative aspect-square min-w-0 overflow-hidden bg-blush text-left"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              loading="lazy"
              sizes="(max-width: 767px) 50vw, (max-width: 1279px) 33vw, 380px"
              className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
            />

            {/* Image overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/30"
            />

            {/* Expand icon */}
            <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background/90 text-espresso">
              <Expand
                size={16}
                aria-hidden="true"
              />
            </span>

            {/* Image title */}
            <div className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/80 to-transparent p-5 text-white md:block">
              <span className="font-body text-[10px] uppercase tracking-widest">
                {image.category}
              </span>
              {" "}

              <p className="mt-1 font-heading text-xl">
                {image.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-dialog-title"
        onClose={restoreGalleryFocus}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPrevious();
          }

          if (event.key === "ArrowRight") {
            event.preventDefault();
            showNext();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeGallery();
          }
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[92vw] max-w-4xl overflow-auto border-0 bg-espresso p-0 text-white backdrop:bg-black/85"
      >
        <div className="relative p-4 sm:p-6">

          {/* Lightbox header */}
          <div className="mb-4 flex items-center justify-between gap-4">

            <p
              id="gallery-dialog-title"
              className="font-heading text-xl sm:text-2xl"
            >
              Galería Lumé
            </p>

            <button
              type="button"
              autoFocus
              onClick={closeGallery}
              aria-label="Cerrar galería"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline-white"
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>

          {/* Active image */}
          {activeImage && (
            <>
              <div className="relative h-[min(52dvh,560px)] w-full bg-black/20">
                <Image
                  key={activeImage.id}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="(max-width: 767px) 90vw, 850px"
                  className="object-contain"
                />
              </div>

              {/* Image information and controls */}
              <div className="mt-5 flex items-center justify-between gap-3">

                <button
                  type="button"
                  onClick={showPrevious}
                  disabled={images.length <= 1}
                  aria-label="Fotografía anterior"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 hover:bg-white/10 focus-visible:outline-white disabled:opacity-40"
                >
                  <ChevronLeft
                    size={24}
                    aria-hidden="true"
                  />
                </button>

                <div
                  aria-live="polite"
                  className="min-w-0 text-center"
                >
                  <p className="font-heading text-xl sm:text-3xl">
                    {activeImage.title}
                  </p>

                  <p className="mt-2 font-body text-xs text-blush">
                    {activeIndex + 1} / {images.length}
                    {" · "}
                    {activeImage.category}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={showNext}
                  disabled={images.length <= 1}
                  aria-label="Fotografía siguiente"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 hover:bg-white/10 focus-visible:outline-white disabled:opacity-40"
                >
                  <ChevronRight
                    size={24}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
