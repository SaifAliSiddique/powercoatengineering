"use client";
import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { gallery } from "@/lib/data";
const filters = [
  "All",
  "Laser Cutting",
  "Powder Coating",
  "Fabrication",
  "Workshop",
  "Finished Products",
];
export function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<string | null>(null);
  const items =
    filter === "All" ? gallery : gallery.filter((x) => x[0] === filter);
  const activeItem = active ? gallery.find((item) => item[1] === active) : null;
  return (
    <>
      <div className="gallery-toolbar">
        <div>
          <span>Explore by process</span>
          <p>{items.length.toString().padStart(2, "0")} selected works</p>
        </div>
        <div className="gallery-filters">
          {filters.map((x) => (
            <button
              onClick={() => setFilter(x)}
              key={x}
              className={filter === x ? "active" : ""}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
      <div className="gallery-editorial-grid">
        {items.map(([cat, img], i) => (
          <button
            onClick={() => setActive(img)}
            key={cat}
            className={`gallery-tile group ${i === 0 ? "gallery-featured" : ""}`}
          >
            <Image fill src={img} alt={cat} className="object-cover" />
            <span className="gallery-tile-overlay" />
            <span className="gallery-tile-index">0{i + 1}</span>
            <span className="gallery-tile-caption">
              <small>PowerCoat process</small>
              <b className="display">{cat}</b>
              <i>
                View image <ZoomIn />
              </i>
            </span>
          </button>
        ))}
      </div>
      {active && (
        <button onClick={() => setActive(null)} className="gallery-lightbox">
          <X className="gallery-lightbox-close" />
          <span className="gallery-lightbox-image">
            <Image
              fill
              src={active}
              alt="Gallery preview"
              className="object-contain"
            />
          </span>
          {activeItem && (
            <span className="gallery-lightbox-caption">
              <small>PowerCoat Gallery</small>
              <b className="display">{activeItem[0]}</b>
            </span>
          )}
        </button>
      )}
    </>
  );
}
