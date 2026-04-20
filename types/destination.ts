export interface Coordinates {
  lat: number;
  lng: number;
}

export type MediaType = "image" | "video";

export interface MediaItem {
  type: MediaType;
  /** Path relative to /public, e.g. "/media/bologna/piazza.jpg" */
  src: string;
  alt: string;
  altZh?: string;
  altDa?: string;
  /** Optional caption shown below the media */
  caption?: string;
  captionZh?: string;
  captionDa?: string;
  /** For video: optional poster image path */
  poster?: string;
}

export interface Day {
  title: string;
  titleZh?: string;
  titleDa?: string;
  description?: string;
  descriptionZh?: string;
  descriptionDa?: string;
  media: readonly MediaItem[];
}

export interface Destination {
  id: string;
  name: string;
  nameZh?: string;
  nameDa?: string;
  country: string;
  countryZh?: string;
  countryDa?: string;
  coordinates: Coordinates;
  /** Format: "YYYY.MM" */
  date: string;
  summary: string;
  summaryZh?: string;
  summaryDa?: string;
  imagePath: string;
  imageAlt: string;
  /** Hex color for the globe pin, defaults to clay red #c1440e */
  pinColor?: string;
  /** Optional video to replace the static hero image on the destination page */
  heroVideo?: string;
  /** Day-by-day sections shown in the gallery on the destination page */
  days?: readonly Day[];
}
