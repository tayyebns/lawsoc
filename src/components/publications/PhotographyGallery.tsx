"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Album, Photo } from "@/data/hub";
import { EmptyState } from "@/components/shared/EmptyState";
import { formatDate } from "@/lib/events";
export function PhotographyGallery({ albums }: { albums: Album[] }) {
  const [selected, setSelected] = useState<Photo | null>(null);
  const [filter, setFilter] = useState("all");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const close = () => {
    dialog.current?.close();
    trigger.current?.focus();
  };
  const visible = albums.filter(
    (album) => filter === "all" || album.id === filter,
  );
  return (
    <div>
      {albums.length > 0 && (
        <div className="mb-6">
          <label htmlFor="photo-album" className="text-ink-700 mr-4">
            Browse by event or activity
          </label>
          <select
            id="photo-album"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-ink-200 bg-cream-50 text-ink-700 px-4 py-3 max-w-full"
          >
            <option value="all">All albums</option>
            {albums.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title}
              </option>
            ))}
          </select>
        </div>
      )}
      {visible.length === 0 ? (
        <EmptyState
          title="Our community, in pictures"
          description="Event photographs have not yet been supplied. Albums will bring together society activities, with captions and dates where available."
        />
      ) : (
        visible.map((album) => (
          <section key={album.id} className="mb-10">
            <h3 className="text-2xl text-navy-900 mb-3">{album.title}</h3>
            {album.date && (
              <p className="text-ink-500 mb-4">{formatDate(album.date)}</p>
            )}
            {album.eventSlug && (
              <Link
                className="hub-link mb-5"
                href={`/events/${album.eventSlug}`}
              >
                About this event →
              </Link>
            )}
            {album.photos.length === 0 && (
              <p className="text-ink-500">Photographs awaiting publication.</p>
            )}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {album.photos.map((photo) => (
                <figure key={photo.id}>
                  <button
                    className="block w-full cursor-zoom-in"
                    aria-label={`Enlarge photograph: ${photo.alt}`}
                    onClick={(e) => {
                      trigger.current = e.currentTarget;
                      setSelected(photo);
                      dialog.current?.showModal();
                    }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="w-full aspect-[4/3] object-cover"
                    />
                  </button>
                  {(photo.caption || photo.date) && (
                    <figcaption className="text-ink-500 text-sm mt-3">
                      {photo.caption}
                      {photo.date && (
                        <span className="block">{formatDate(photo.date)}</span>
                      )}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        ))
      )}
      <dialog
        ref={dialog}
        className="photo-dialog"
        aria-labelledby="photo-title"
        onClose={() => trigger.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="p-4 md:p-6">
          <button
            type="button"
            autoFocus
            onClick={close}
            className="block ml-auto mb-4 text-ink-700 px-4 py-2 border border-ink-200"
          >
            Close photograph ×
          </button>
          {selected && (
            <>
              <Image
                src={selected.src}
                alt={selected.alt}
                width={selected.width}
                height={selected.height}
                sizes="90vw"
                className="max-h-[70vh] w-auto max-w-full object-contain mx-auto"
              />
              <p id="photo-title" className="text-ink-700 mt-4">
                {selected.caption ?? selected.alt}
              </p>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
