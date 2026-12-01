import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import useScrollReveal from "@/hooks/useScrollReveal";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useListings } from "@/hooks/useListings";
import { useLanguage } from "@/contexts/LanguageContext";
import ResortFooter from "@/components/ResortFooter";
import {
  getListingGuestLabel,
  getListingHighlights,
  getListingImage,
  getListingTagline,
  getVillaSizeLabel,
} from "@/lib/listingPresentation";
import {
  createRequestPath,
  createRequestSelectionContextFromListing,
} from "@/lib/request";
import { antiguaBellaGallery, antiguaBellaStaysHero } from "@/data/antiguabellaMedia";
import { antiguaSoleilGallery } from "@/data/antiguasoleilMedia";

const highlights = [
  {
    title: "Two Neighboring Villas",
    body: "Each can be booked on its own. Together they offer six bedrooms and four bathrooms.",
  },
  {
    title: "Single-Story Living",
    body: "Each villa has three bedrooms, two bathrooms, one kitchen and one living room.",
  },
  {
    title: "Shared Outdoor Spaces",
    body: "Pool, patio, gazebo, swinging chair and seasonal fruit garden. The pool is private to your party when you rent both villas.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const Stays = () => {
  useScrollReveal();
  usePageMeta({
    title: "Private Stays — AntiguaBella",
    description:
      "AntiguaBella and AntiguaSoleil: two neighboring three-bedroom villas just outside Jolly Harbour, Antigua.",
    canonicalPath: "/stays",
  });
  const { villas } = useListings();
  const { t } = useLanguage();
  const [guestsFilter, setGuestsFilter] = useState("any");

  const filteredVillas = useMemo(() => {
    return villas.filter((v) => {
      if (guestsFilter !== "any") {
        const minGuests = parseInt(guestsFilter, 10);
        if (v.maxGuests == null || v.maxGuests < minGuests) return false;
      }
      return true;
    });
  }, [villas, guestsFilter]);

  const galleryImages = [
    ...["bella-living", "bella-canopy-bedroom", "bella-yellow-bedroom", "bella-kitchen"].map((id) => {
      const photo = antiguaBellaGallery.find((item) => item.id === id);
      return photo ? { ...photo, alt: `AntiguaBella: ${photo.alt}` } : null;
    }).filter((photo) => photo !== null),
    ...antiguaSoleilGallery
      .filter((photo) => photo.id === "open-plan" || photo.id === "glass-bath")
      .map((photo) => ({
        ...photo,
        alt: `AntiguaSoleil: ${photo.alt}`,
      })),
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-[clamp(22rem,62svh,34rem)] overflow-hidden md:h-[80vh]">
        <img
          src={antiguaBellaStaysHero.src}
          srcSet={antiguaBellaStaysHero.srcSet}
          sizes="100vw"
          alt={antiguaBellaStaysHero.alt}
          width={antiguaBellaStaysHero.width}
          height={antiguaBellaStaysHero.height}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[center_72%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, hsla(0,0%,0%,0.45) 0%, hsla(0,0%,0%,0.25) 50%, hsla(0,0%,0%,0.55) 100%)",
          }}
        />

        {/* Back nav */}
        <div className="absolute top-0 left-0 right-0 z-20 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6 md:py-8 lg:px-12">
          <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
            <Link
              to="/"
              className="flex items-center gap-1.5 justify-self-start text-foreground/50 transition-colors duration-300 hover:text-foreground/80"
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
              <span className="text-[10px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.22em]">{t("common_back")}</span>
            </Link>
            <a href="/" className="luxury-heading justify-self-center whitespace-nowrap text-[clamp(1.05rem,4.8vw,1.2rem)] tracking-wide text-foreground/90 md:text-xl">
              Antigua<span className="gold-text">Bella</span>
            </a>
            <Link
              to="/request"
              className="justify-self-end whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.12em] text-foreground/50 transition-colors duration-300 hover:text-foreground/80 sm:tracking-[0.22em]"
            >
              {t("common_request")}
            </Link>
          </div>
        </div>

        {/* Hero text */}
        <div className="relative z-10 flex h-full flex-col items-center justify-end px-5 pb-10 text-center md:pb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="luxury-subheading text-primary mb-4"
          >
            <span style={{ WebkitTextStroke: '0.5px black', textShadow: '-0.3px 0 black, 0 0.3px black, 0.3px 0 black, 0 -0.3px black' }}>{t("stays_eyebrow")}</span>
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="luxury-heading mb-4 text-[clamp(2rem,8vw,2.6rem)] leading-[1.1] text-foreground md:text-5xl lg:text-6xl xl:text-7xl"
          >
            {t("stays_title_main")} <span className="italic">{t("stays_title_accent")}</span>
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="luxury-divider mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="luxury-body text-foreground/50 max-w-lg text-sm md:text-base"
          >
            {t("stays_copy")}
          </motion.p>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="bg-card border-y border-border/20">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-16 lg:px-12 lg:py-20">
          <div className="grid gap-6 md:grid-cols-3 md:gap-14">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                className="text-center md:text-left"
              >
                <h3 className="luxury-heading text-lg text-foreground mb-3">{item.title}</h3>
                <p className="luxury-body text-muted-foreground/60 text-sm leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Villa Listings */}
      <section className="py-12 md:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div
            className="mb-8 flex flex-col gap-3 rounded-2xl border border-border/30 bg-card/50 px-4 py-4 sm:mb-12 sm:flex-row sm:flex-wrap sm:items-center sm:px-5"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <span className="luxury-subheading text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
              {t("common_refine")}
            </span>
            <select
              value={guestsFilter}
              onChange={(e) => setGuestsFilter(e.target.value)}
              className="luxury-body w-full rounded-lg border border-border/40 bg-background/50 px-3 py-2.5 text-[13px] text-foreground/80 focus:border-primary/40 focus:outline-none sm:w-auto sm:px-4"
            >
              <option value="any">{t("common_any_guests")}</option>
              <option value="2">{t("common_guest_count", { count: 2 })}</option>
              <option value="4">{t("common_guest_count", { count: 4 })}</option>
              <option value="6">{t("common_guest_count", { count: 6 })}</option>
              <option value="8">8+ {t("common_guest_plural")}</option>
            </select>
          </div>
          <p className="luxury-body mb-8 text-[13px] text-muted-foreground">
            Guest numbers are villa maximums, excluding infants: 8 per villa, or 16 for both with no more than 8 in either. Airbnb booking limits currently differ and may be lower. The pool is shared when the villas are rented separately and private to your party when you rent both.
          </p>
          <div className="space-y-12 md:space-y-24 lg:space-y-32">
            {filteredVillas.length === 0 ? (
              <p className="luxury-body text-muted-foreground/70 text-center py-12">
                {t("stays_no_match")}
              </p>
            ) : (
            filteredVillas.map((villa, i) => {
              const isEven = i % 2 === 0;
              const sizeText = getVillaSizeLabel(villa);
              const guestsText = getListingGuestLabel(villa);

              return (
                <motion.div
                  key={villa.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={fadeUp}
                  className={`grid lg:grid-cols-2 gap-8 lg:gap-14 items-center ${
                    !isEven ? "lg:direction-rtl" : ""
                  }`}
                >
                  {/* Image */}
                  <div className={`relative overflow-hidden rounded-2xl ${!isEven ? "lg:order-2" : ""}`}>
                    <img
                      src={getListingImage(villa)}
                      alt={
                        villa.id === "AntiguaBella"
                          ? "Terrace table overlooking the coast at AntiguaBella"
                          : villa.id === "AntiguaSoleil"
                            ? "Pool and lounge terrace at AntiguaSoleil overlooking the coast"
                            : `${villa.title} residence`
                      }
                      width={1200}
                      height={731}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-1400 ease-out hover:scale-[1.03] sm:aspect-auto sm:h-[320px] md:h-[480px]"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: "linear-gradient(180deg, transparent 60%, hsla(0,0%,0%,0.3) 100%)",
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div className={`flex flex-col justify-center ${!isEven ? "lg:order-1" : ""}`}>
                    <p className="luxury-subheading text-primary mb-3 text-[10px]">
                      {getListingTagline(villa)}
                    </p>
                    <h2 className="luxury-heading mb-4 text-[clamp(1.75rem,7vw,2rem)] text-foreground md:text-4xl">
                      {villa.title}
                    </h2>
                    <div className="luxury-divider mb-5 !mx-0" />
                    <p className="luxury-body text-muted-foreground/60 text-sm leading-[1.8] mb-6">
                      {villa.description}
                    </p>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-4 mb-6">
                      <span className="luxury-subheading text-[10px] text-foreground/40">
                        {sizeText}
                      </span>
                      <span className="text-foreground/15">|</span>
                      <span className="luxury-subheading text-[10px] text-foreground/40">
                        {guestsText}
                      </span>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2 mb-8">
                      {getListingHighlights(villa).map((f) => (
                        <span
                          key={f}
                          className="luxury-body text-foreground/40 text-[13px] flex items-center gap-2"
                        >
                          <span
                            className="w-1 h-1 rounded-full flex-shrink-0"
                            style={{ background: "hsl(var(--primary))" }}
                          />
                          {f}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={createRequestPath(
                        createRequestSelectionContextFromListing(villa)
                      )}
                      className="luxury-btn-outline self-start"
                    >
                      {t("common_request_stay")}
                    </Link>
                  </div>
                </motion.div>
              );
            })
            )}
          </div>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="bg-card py-12 md:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div data-reveal="slide-up" className="section-header">
            <p className="luxury-subheading text-primary mb-4">Gallery</p>
            <h2 className="luxury-heading mb-5 text-[clamp(1.75rem,7vw,2.15rem)] text-foreground md:text-4xl">
              A Glimpse of <span className="italic">Paradise</span>
            </h2>
            <div className="luxury-divider mb-6" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {galleryImages.map((photo, i) => (
                <motion.div
                  key={photo.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="relative overflow-hidden rounded-xl aspect-[4/3]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1400 ease-out hover:scale-[1.05]"
                  />
                </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 lg:py-28 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <p className="luxury-subheading text-primary mb-4">Begin Your Journey</p>
            <h2 className="luxury-heading mb-5 text-[clamp(1.75rem,7vw,2.15rem)] text-foreground md:text-4xl">
              {t("stays_ready_main")} <span className="italic">{t("stays_ready_accent")}</span>
            </h2>
            <div className="luxury-divider mb-6" />
            <p className="luxury-body text-muted-foreground/60 text-sm leading-relaxed mb-10">
              {t("stays_ready_copy")}
            </p>
            <Link to="/request" className="luxury-btn-outline">
              {t("common_request_stay")}
            </Link>
          </motion.div>
        </div>
      </section>

      <ResortFooter />
    </div>
  );
};

export default Stays;
