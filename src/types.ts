export interface RSVP {
  id: string;
  name: string;
  status: "attending" | "not_attending";
  guestsCount: number;
  message: string;
  createdAt: string;
}

export interface GuestbookMessage {
  id: string;
  name: string;
  relationship: "family" | "friend" | "colleague" | "other";
  message: string;
  createdAt: string;
}

export interface LoveStory {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  time: string;
  dateStr: string;
  locationName: string;
  address: string;
  googleMapsLink: string;
  iframeEmbedSrc: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  category: "prewedding" | "ceremony" | "reception";
}
