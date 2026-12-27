import Image from "next/image";
import Link from "next/link";
import { Courier_Prime } from "next/font/google";
import SectionPage from "@/app/global/components/section-page";
import bookingsBanner from "@/app/(pages)/live/assets/images/rivkala-live-page-assets/bookings-enquiries-banner-transparent.webp";
import headingArt from "@/app/(pages)/live/assets/images/rivkala-live-page-assets/live-gigs-heading-transparent.webp";
import livePoster from "@/app/(pages)/live/assets/images/live-poster.webp";
import { artistUrl, getBandsintownGigs, type BandsintownGig } from "@/backend/services/bandsintown";
import styles from "@/app/(pages)/live/styles/live-page.module.css";

const liveType = Courier_Prime({
  variable: "--font-live-typewriter",
  subsets: ["latin"],
  weight: ["400", "700"],
});

function EventRow({ event }: { event: BandsintownGig }) {
  const date = new Date(`${event.datetime.slice(0, 10)}T12:00:00Z`);
  const day = event.datetime.slice(8, 10);
  const month = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }).format(date).toUpperCase();
  const time = event.datetime.slice(11, 16);
  const action = event.ticketUrl ? "TICKETS >" : "EVENT INFO >";
  return (
    <a className={styles.eventLink} href={event.ticketUrl || event.eventUrl} target="_blank" rel="noopener noreferrer"
      aria-label={`${event.title}, ${event.location}, ${day} ${month}, ${time}. ${action}`}>
      <span className={styles.eventSticker} aria-hidden="true" />
      <span className={styles.eventDate} aria-hidden="true">
        <span className={styles.eventDay}>{day}</span>
        <span className={styles.eventMonth}>{month}</span>
      </span>
      <span className={styles.eventDetails}>
        <span className={styles.eventTitle}>{event.title}</span>
        <span className={styles.eventLocation}>{event.location}</span>
      </span>
      <span className={styles.eventTime}>{time}</span>
      <span className={styles.ticketHitArea}>{action}</span>
    </a>
  );
}

export const dynamic = "force-dynamic";

export default async function LivePage() {
  const { events: liveEvents, unavailable } = await getBandsintownGigs();

  return (
    <SectionPage title="Live gigs" variant="live">
      <div className={`${styles.page} ${liveType.variable}`}>
        <div className={styles.poster}>
          <section className={styles.gigPanel} aria-label="Live dates">
            <div className={styles.headingCluster} aria-hidden="true">
              <Image
                className={styles.headingArt}
                src={headingArt}
                alt=""
                fetchPriority="high"
                sizes="(max-width: 900px) calc(100vw - 1.5rem), (max-width: 1300px) 47.6vw, 37.4rem"
              />
            </div>

            {liveEvents.length ? (
              <ul className={styles.eventList}>
                {liveEvents.map((event) => (
                  <li className={styles.eventItem} key={event.id}>
                    <EventRow event={event} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className={styles.emptyState}>
                <p>{unavailable ? "Check Bandsintown for dates" : "More dates soon"}</p>
                <a href={artistUrl} target="_blank" rel="noopener noreferrer">Rivkala on Bandsintown</a>
                <Link href="/contact">Bookings and enquiries</Link>
              </div>
            )}
          </section>

          <div className={styles.collage} aria-hidden="true">
            <Image
              className={styles.collageImage}
              src={livePoster}
              alt=""
              sizes="(max-width: 900px) min(92vw, 28rem), (max-width: 1300px) 36vw, 34rem"
            />
          </div>

          <Link
            className={styles.bookingLink}
            href="/contact"
            aria-label="Bookings and enquiries"
          >
            <Image
              src={bookingsBanner}
              alt=""
              sizes="(max-width: 900px) 86vw, 28rem"
            />
          </Link>
        </div>
      </div>
    </SectionPage>
  );
}
