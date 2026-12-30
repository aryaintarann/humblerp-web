/* eslint-disable @next/next/no-img-element -- Discord's proxy already serves resized WebP */
"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/gallery";

const icons = {
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  expand: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",
  close: "M6 6l12 12M18 6L6 18",
  zoomIn: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5L20 20M8 10.5h5M10.5 8v5",
  zoomOut: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5L20 20M8 10.5h5",
  link: "M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.5-5.5L12 7.5M14 10a4 4 0 0 0-6-.5l-3 3A4 4 0 0 0 10.500 18l1.5-1.5",
  check: "M5 12.5l4.5 4.5L19 7.5",
  download: "M12 4v11M7 11l5 5 5-5M5 20h14",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

export function GalleryRow({ title, photos }: { title: string; photos: Photo[] }) {
  const list = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [status, setStatus] = useState("");
  // how far the row is scrolled, 0 to 1, for the position line and the arrow states
  const [position, setPosition] = useState(0);
  const photo = index === null ? undefined : photos[index];

  // cover each photo only once JS can uncover it again, then open it as it scrolls into view
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          seen.unobserve(e.target);
        }),
      { threshold: 0.2 },
    );
    list.current?.querySelectorAll("li").forEach((li) => {
      li.classList.add("armed");
      seen.observe(li);
    });
    return () => seen.disconnect();
  }, [photos]);

  const track = () => {
    const el = list.current;
    if (el) setPosition(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
  };
  // keep the active thumbnail visible inside the viewer
  useEffect(() => {
    dialog.current?.querySelector('.thumbs [aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [index]);

  const show = (i: number) => {
    setIndex((i + photos.length) % photos.length);
    setZoomed(false);
    setStatus("");
  };
  const open = (i: number) => {
    show(i);
    dialog.current?.showModal();
  };
  const slide = (direction: number) =>
    list.current?.scrollBy({ left: direction * list.current.clientWidth * 0.8, behavior: "smooth" });
  const copy = async (id: string) => {
    try {
      await navigator.clipboard.writeText(`${location.origin}/foto/${id}`);
      setStatus("Link tersalin.");
    } catch {
      setStatus(`Gagal menyalin. Salin manual: ${location.origin}/foto/${id}`);
    }
  };

  return (
    <>
      <div className="row-head wrap">
        <h3>
          {title} <small>{photos.length} foto</small>
        </h3>
        <div>
          <button type="button" onClick={() => slide(-1)} disabled={position <= 0.01} aria-label={`Geser foto ${title} ke kiri`}>
            <Icon name="left" />
          </button>
          <button type="button" onClick={() => slide(1)} disabled={position >= 0.99} aria-label={`Geser foto ${title} ke kanan`}>
            <Icon name="right" />
          </button>
        </div>
      </div>

      <ul className="photos" ref={list} onScroll={track}>
        {photos.map((p, i) => (
          <li key={p.id}>
            <button type="button" onClick={() => open(i)}>
              <img src={p.thumb} alt={`Foto ${title} di kota Humble Roleplay, ${p.date}`} width={p.width} height={p.height} loading="lazy" />
              <span className="caption" aria-hidden="true">
                <span>{p.date}</span>
                <Icon name="expand" />
              </span>
              <span className="shutter" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((k) => (
                  <i key={k} style={{ animationDelay: `${150 + k * 70}ms` }} />
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="position wrap" aria-hidden="true">
        <i style={{ translate: `${position * 300}% 0` }} />
      </div>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={`Penampil foto ${title}`}
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (index === null) return;
          if (e.key === "ArrowLeft") show(index - 1);
          if (e.key === "ArrowRight") show(index + 1);
        }}
      >
        {photo && index !== null && (
          <>
            <img className="ambient" src={photo.thumb} alt="" aria-hidden="true" width={photo.width} height={photo.height} />

            <header className="viewer-head">
              <p>
                <strong>{title}</strong>
                <span>{index + 1} / {photos.length} · {photo.date}</span>
              </p>
              <button type="button" className="tool close" onClick={() => dialog.current?.close()} aria-label="Tutup">
                <Icon name="close" />
              </button>
            </header>

            <div className="viewer-main">
              <div
                className={zoomed ? "stage zoomed" : "stage"}
                onPointerDown={(e) => (swipeStart.current = e.clientX)}
                onPointerUp={(e) => {
                  const moved = e.clientX - (swipeStart.current ?? e.clientX);
                  // while zoomed, dragging pans the picture instead of changing it
                  if (!zoomed && Math.abs(moved) > 50) show(index + (moved < 0 ? 1 : -1));
                  else if (Math.abs(moved) < 8 && e.button === 0) setZoomed(!zoomed);
                }}
              >
                <img key={photo.id} src={photo.full} alt={`Foto ${title} di kota Humble Roleplay, ${photo.date}`} width={photo.width} height={photo.height} draggable={false} />
              </div>
              <button type="button" className="tool nav prev" onClick={() => show(index - 1)} aria-label="Foto sebelumnya">
                <Icon name="left" />
              </button>
              <button type="button" className="tool nav next" onClick={() => show(index + 1)} aria-label="Foto berikutnya">
                <Icon name="right" />
              </button>
              <p role="status" className="toast">{status}</p>
            </div>

            <footer className="viewer-foot">
              <div className="actions-bar">
                <button type="button" className="tool" onClick={() => setZoomed(!zoomed)} aria-pressed={zoomed}>
                  <Icon name={zoomed ? "zoomOut" : "zoomIn"} />
                  <span>{zoomed ? "Perkecil" : "Zoom"}</span>
                </button>
                <button type="button" className="tool" onClick={() => copy(photo.id)}>
                  <Icon name={status === "Link tersalin." ? "check" : "link"} />
                  <span>Salin link</span>
                </button>
                <a className="tool primary" href={`/foto/${photo.id}?unduh`} download>
                  <Icon name="download" />
                  <span>Download</span>
                </a>
              </div>
              <div className="thumbs">
                {photos.map((p, i) => (
                  <button key={p.id} type="button" onClick={() => show(i)} aria-current={i === index} aria-label={`Foto ${i + 1}`}>
                    <img src={p.thumb} alt="" width={p.width} height={p.height} loading="lazy" />
                  </button>
                ))}
              </div>
            </footer>
          </>
        )}
      </dialog>
    </>
  );
}
