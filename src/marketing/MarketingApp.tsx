import { useEffect, type ReactNode } from "react";
import {
  CONTACT_EMAIL, indoor, kitchenLaundry, listings, occupancyNote, sharedOutdoor,
  stayTimes, surveillance, villaOutdoor, type Listing,
} from "./content";

const PRODUCTION_HOSTS = ["antiguabella.com", "www.antiguabella.com"];

const meta: Record<string, [string, string]> = {
  "/": ["AntiguaBella & AntiguaSoleil — Two villas in Antigua",
    "Two neighboring vacation villas in Jennings New Extension, just outside Jolly Harbour, Antigua."],
  "/villas": ["Choose your villa — AntiguaBella & AntiguaSoleil",
    "AntiguaBella, AntiguaSoleil, or both villas together."],
  "/privacy": ["Privacy — AntiguaBella", "How this website handles information."],
  "/terms": ["Website terms — AntiguaBella", "Terms for using this website."],
};

const Brand = () => (
  <a href="/" className="mk-brand">Antigua<span>Bella</span></a>
);

const Header = () => (
  <header className="mk-header">
    <Brand />
    <nav aria-label="Main">
      <a href="/villas">Villas</a>
    </nav>
  </header>
);

const Footer = () => (
  <footer className="mk-footer">
    <Brand />
    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    <nav aria-label="Legal">
      <a href="/privacy">Privacy</a>
      <a href="/terms">Terms</a>
    </nav>
  </footer>
);

const List = ({ title, items }: { title: string; items: string[] }) => (
  <section className="mk-list">
    <h3>{title}</h3>
    <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
  </section>
);

const Home = () => (
  <>
    <section className="mk-hero">
      <img
        src="/media/antiguabella/01-homepage-pool-terrace-1920.jpg"
        srcSet="/media/antiguabella/01-homepage-pool-terrace-1280.jpg 1280w, /media/antiguabella/01-homepage-pool-terrace-1920.jpg 1920w"
        sizes="100vw" width={1920} height={1440}
        alt="Pool and terracotta terrace with a white pergola and coastal view"
      />
      <div className="mk-hero-text">
        <h1>AntiguaBella <em>&amp;</em> AntiguaSoleil</h1>
        <p>Two neighboring vacation villas in Jennings New Extension, just outside Jolly Harbour, Antigua and Barbuda.</p>
        <a className="mk-btn" href="/villas">Choose your villa</a>
      </div>
    </section>

    <section className="mk-section mk-narrow">
      <h2>Two villas, booked separately or together</h2>
      <p>Each villa is single-story, with three bedrooms and two bathrooms, and can be booked on its own. Together they offer six bedrooms and four bathrooms.</p>
      <p>The property is fully fenced and secluded, with ocean views from patios and bedrooms. The pool and some outdoor areas are shared between the two villas.</p>
    </section>

    <section className="mk-section mk-alt">
      <div className="mk-wrap">
        <h2>Inside each villa</h2>
        <div className="mk-cols">
          <List title="Comfort" items={indoor} />
          <List title="Kitchen and laundry" items={kitchenLaundry} />
        </div>
      </div>
    </section>

    <section className="mk-section">
      <div className="mk-wrap">
        <h2>Outdoors</h2>
        <div className="mk-cols">
          <List title="For each villa" items={villaOutdoor} />
          <List title="Shared between the villas" items={sharedOutdoor} />
        </div>
        <p className="mk-note">When the same party rents both villas, the pool is private to that party.</p>
      </div>
    </section>

    <section className="mk-section mk-alt mk-narrow">
      <h2>Location and beaches</h2>
      <p>The villas are in Jennings New Extension, just outside Jolly Harbour (not within it).</p>
      <p>Mosquito Cove Beach, also called Royal Cove, is about a ten-minute walk away. Hermitage Beach is another nearby beach.</p>
      <a className="mk-btn" href="/villas">Choose your villa</a>
    </section>
  </>
);

export const ListingAction = ({ listing }: { listing: Listing }) =>
  listing.linkActive ? (
    <a className="mk-btn" href={listing.airbnbUrl} target="_blank" rel="noopener noreferrer">
      View {listing.name === "Both villas" ? "both villas" : listing.name} on Airbnb
      <span className="mk-sr"> (opens in a new tab)</span>
    </a>
  ) : (
    <p className="mk-held">Airbnb booking link not yet available</p>
  );

const Villas = () => (
  <>
    <section className="mk-section mk-narrow mk-intro">
      <h1>Choose your villa</h1>
      <p>Book one villa, or both together. Reservations are made through Airbnb. This website does not take bookings or payments.</p>
    </section>
    <div className="mk-cards">
      {listings.map((listing) => (
        <article className="mk-card" key={listing.id} data-listing={listing.id}>
          <picture>
            <source srcSet={`${listing.image.base}-640.webp 640w, ${listing.image.base}.webp 722w`} type="image/webp" sizes="(min-width: 960px) 33vw, 100vw" />
            <img src={`${listing.image.base}.jpg`} alt={listing.image.alt} width={722} height={722} loading="lazy" />
          </picture>
          <div className="mk-card-body">
            <h2>{listing.name}</h2>
            <p>{listing.summary}</p>
            <ul>{listing.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
            <p>{listing.occupancy}</p>
            <p className="mk-pool">{listing.pool}</p>
            <ListingAction listing={listing} />
          </div>
        </article>
      ))}
    </div>
    <section className="mk-section mk-narrow">
      <h2>Good to know</h2>
      <p>{occupancyNote}</p>
      <p>{stayTimes}</p>
      <p>Apart from the pool when one party rents both villas, do not assume exclusive use of shared outdoor areas.</p>
      <p>{surveillance}</p>
      <p>Airbnb shows the price, availability and booking terms for each reservation.</p>
    </section>
  </>
);

const Doc = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mk-section mk-narrow mk-intro">
    <h1>{title}</h1>
    {children}
  </section>
);

const Privacy = () => (
  <Doc title="Privacy">
    <h2>What this website does</h2>
    <p>This website gives information about the AntiguaBella and AntiguaSoleil villas. It has no user accounts, booking forms or payment forms.</p>
    <h2>Analytics and other services</h2>
    <p>The live website uses Google Analytics to measure visits. Google Analytics may set cookies and receive information about your device and the pages you view. The website loads fonts from Google, and it is hosted by Vercel. These providers receive technical information, such as your IP address, when your browser connects to them.</p>
    <h2>Email</h2>
    <p>If you email us, we receive your email address and what you write, and use them to respond to you.</p>
    <h2>Airbnb</h2>
    <p>Reservations are made on Airbnb. Airbnb handles the information you give it under its own privacy policy.</p>
    <h2>Questions</h2>
    <p>For a question about your information, including anything you sent through an earlier version of this website, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
  </Doc>
);

const Terms = () => (
  <Doc title="Website terms">
    <h2>Information only</h2>
    <p>This website describes the AntiguaBella and AntiguaSoleil villas. Using it does not make or hold a reservation, and it does not take payment.</p>
    <h2>Reservations</h2>
    <p>Reservations are made through Airbnb. Price, availability, payment, cancellation and guest limits are shown in the Airbnb booking process, and Airbnb's terms apply to bookings made there.</p>
    <h2>Accuracy</h2>
    <p>We aim to keep property information accurate. Details can change. If this website and a listing differ, contact us before you book.</p>
    <h2>Outside links</h2>
    <p>Links to other websites are subject to those websites' terms and privacy policies.</p>
    <h2>Contact</h2>
    <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
  </Doc>
);

const NotFound = () => (
  <Doc title="Page not found">
    <p><a className="mk-btn" href="/">Return home</a></p>
  </Doc>
);

/** Paths from the earlier site. vercel.json redirects them; this covers local use. */
const RETIRED = /^\/(stays|request|book|payment|bag|auth|reset-password|account|support|blog|sitemap|experiences|charters|concierge)(\/|$)/;

export const resolvePath = (raw: string) => {
  const path = raw.length > 1 ? raw.replace(/\/+$/, "") : raw;
  return RETIRED.test(path) ? "/villas" : path;
};

const pages: Record<string, () => JSX.Element> = {
  "/": Home, "/villas": Villas, "/privacy": Privacy, "/terms": Terms,
};

const MarketingApp = ({ path, host }: { path: string; host: string }) => {
  const route = resolvePath(path);
  const Page = Object.prototype.hasOwnProperty.call(pages, route) ? pages[route] : NotFound;

  useEffect(() => {
    if (route !== path) window.history.replaceState(null, "", route);
    const [title, description] = meta[route] ?? ["Page not found — AntiguaBella", ""];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [route, path]);

  return (
    <div className="mk">
      {PRODUCTION_HOSTS.includes(host) ? null : (
        <p className="mk-preview" role="note">Preview for management review. This is not the live website.</p>
      )}
      <Header />
      <main><Page /></main>
      <Footer />
    </div>
  );
};

export default MarketingApp;
