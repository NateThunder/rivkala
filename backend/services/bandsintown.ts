import "server-only";

import { getShopSecret } from "@/backend/config/cloudflare";
import { getSiteContentValue, upsertSiteContent } from "@/backend/database/store";

export const artistUrl = "https://www.bandsintown.com/a/15679422-rivkala";

export type BandsintownGig = {
  id: string;
  datetime: string;
  title: string;
  location: string;
  ticketUrl: string;
  eventUrl: string;
};

type Snapshot = { fetchedAt: number; events: BandsintownGig[] };
type Event = {
  id: string;
  datetime: string;
  title?: string;
  url: string;
  venue: { name: string; city?: string; region?: string; country?: string };
  offers?: { type: string; url: string; status?: string }[];
};

const cacheKey = "bandsintown-upcoming-events";
const refreshInterval = 15 * 60 * 1000;

function publicUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    url.searchParams.delete("app_id");
    return url.href;
  } catch {
    return "";
  }
}

function normalize(event: Event): BandsintownGig {
  if (!event.id || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(event.datetime) || !event.venue?.name) {
    throw new Error("Invalid Bandsintown event");
  }
  const ticket = event.offers?.find((offer) => offer.type.toLowerCase() === "tickets" && publicUrl(offer.url));
  return {
    id: String(event.id),
    datetime: event.datetime,
    title: event.title || event.venue.name,
    location: [event.venue.city, event.venue.region || event.venue.country].filter(Boolean).join(", "),
    ticketUrl: ticket ? publicUrl(ticket.url) : "",
    eventUrl: publicUrl(event.url) || artistUrl,
  };
}

function upcoming(events: BandsintownGig[]) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return events.filter((event) => event.datetime.slice(0, 10) >= today)
    .sort((a, b) => a.datetime.localeCompare(b.datetime));
}

export async function getBandsintownGigs() {
  const snapshot = await getSiteContentValue<Snapshot | null>(cacheKey, null);
  if (snapshot && Date.now() - snapshot.fetchedAt < refreshInterval) {
    return { events: upcoming(snapshot.events), unavailable: false };
  }

  const key = await getShopSecret("BANDSINTOWN_API_KEY");
  if (key) {
    try {
      const url = new URL("https://rest.bandsintown.com/artists/id_15679422/events");
      url.searchParams.set("app_id", key);
      url.searchParams.set("date", "upcoming");
      const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) });
      if (!response.ok) throw new Error("Bandsintown request failed");
      const payload: unknown = await response.json();
      if (!Array.isArray(payload)) throw new Error("Invalid Bandsintown response");
      const events = payload.map(normalize);
      try {
        await upsertSiteContent(cacheKey, { fetchedAt: Date.now(), events });
      } catch {
        console.warn("Could not persist Bandsintown events");
      }
      return { events: upcoming(events), unavailable: false };
    } catch {
      console.warn("Could not refresh Bandsintown events");
    }
  }
  return { events: upcoming(snapshot?.events ?? []), unavailable: true };
}
