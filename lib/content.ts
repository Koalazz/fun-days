import fs from "fs";
import path from "path";
import type { Destination } from "@/types/destination";

const CONTENT_ROOT = path.join(process.cwd(), "public", "content", "destinations");
const CONTENT_URL_BASE = "/content/destinations";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface GalleryItem {
  file: string;
  /** Defaults to "photo" if omitted in meta.json */
  type: "photo" | "video";
  alt: string;
  caption: string;
  /** Resolved public URL for use in <img> / <video> */
  url: string;
}

export interface DestinationContent extends Destination {
  gallery: GalleryItem[];
}

interface MetaJson {
  name: string;
  country: string;
  coordinates: { lat: number; lng: number };
  date: string;
  pinColor?: string;
  summary: string;
  coverAlt: string;
  gallery?: Array<{
    file: string;
    type?: "photo" | "video";
    alt: string;
    caption: string;
  }>;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function findCoverFile(cityDir: string): string | null {
  const files = fs.readdirSync(cityDir);
  return files.find((f) => /^cover\.(jpg|jpeg|png|webp|svg)$/i.test(f)) ?? null;
}

function readMeta(cityDir: string, id: string): MetaJson {
  const metaPath = path.join(cityDir, "meta.json");
  const raw = fs.readFileSync(metaPath, "utf-8");
  const meta = JSON.parse(raw) as MetaJson;

  const required = ["name", "country", "coordinates", "date", "summary", "coverAlt"] as const;
  for (const field of required) {
    if (!(field in meta)) {
      throw new Error(`[content] meta.json for "${id}" is missing required field: "${field}"`);
    }
  }
  return meta;
}

// ─── Public API ──────────────────────────────────────────────────────────────

/**
 * Returns all destinations from the content folder, sorted by date descending.
 * Skips folders whose name starts with "_" (e.g. _template).
 * Safe to call in Server Components only.
 */
export function getAllDestinations(): Destination[] {
  if (!fs.existsSync(CONTENT_ROOT)) return [];

  const entries = fs.readdirSync(CONTENT_ROOT, { withFileTypes: true });
  const destinations: Destination[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith("_")) continue;
    const id = entry.name;
    const cityDir = path.join(CONTENT_ROOT, id);

    try {
      const meta = readMeta(cityDir, id);
      const coverFile = findCoverFile(cityDir);
      const imagePath = coverFile
        ? `${CONTENT_URL_BASE}/${id}/${coverFile}`
        : "";

      destinations.push({
        id,
        name: meta.name,
        country: meta.country,
        coordinates: meta.coordinates,
        date: meta.date,
        summary: meta.summary,
        imagePath,
        imageAlt: meta.coverAlt,
        pinColor: meta.pinColor,
      });
    } catch (err) {
      console.error(`[content] Skipping "${id}":`, err);
    }
  }

  return destinations.sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * Returns full content (summary + gallery) for a single destination.
 * Returns null if the folder or meta.json does not exist.
 * Safe to call in Server Components only.
 */
export function getDestinationContent(id: string): DestinationContent | null {
  const cityDir = path.join(CONTENT_ROOT, id);
  if (!fs.existsSync(cityDir)) return null;

  try {
    const meta = readMeta(cityDir, id);
    const coverFile = findCoverFile(cityDir);
    const imagePath = coverFile
      ? `${CONTENT_URL_BASE}/${id}/${coverFile}`
      : "";

    const gallery: GalleryItem[] = (meta.gallery ?? []).map((item) => ({
      file: item.file,
      type: item.type ?? "photo",
      alt: item.alt,
      caption: item.caption,
      url: `${CONTENT_URL_BASE}/${id}/gallery/${item.file}`,
    }));

    return {
      id,
      name: meta.name,
      country: meta.country,
      coordinates: meta.coordinates,
      date: meta.date,
      summary: meta.summary,
      imagePath,
      imageAlt: meta.coverAlt,
      pinColor: meta.pinColor,
      gallery,
    };
  } catch (err) {
    console.error(`[content] Failed to load "${id}":`, err);
    return null;
  }
}
