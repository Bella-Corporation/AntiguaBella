import { Link } from "react-router-dom";
import { Award, KeyRound, Globe, Star } from "lucide-react";

const accolades = [
  { name: "Two Villas", detail: "Inquire about one villa, or both together", icon: Award },
  { name: "Six Bedrooms", detail: "Three bedrooms and two bathrooms in each villa", icon: KeyRound },
  { name: "Swimming Pool", detail: "Shared, or private to your party when you rent both villas", icon: Globe },
  { name: "Beach Nearby", detail: "About a ten-minute walk to Mosquito Cove Beach", icon: Star },
];

const AwardsSection = () => {
  return (
    <section className="section-padding bg-card border-t border-border/10">
      <div data-reveal="slide-up" className="mx-auto max-w-7xl">
        <div className="mb-8 text-center md:mb-12">
          <p data-reveal="slide-up" data-reveal-delay="120" className="luxury-subheading text-primary/60 mb-6">The Property</p>
          <h2 data-reveal="slide-up" data-reveal-delay="220" className="luxury-heading text-[clamp(1.55rem,6.5vw,1.85rem)] leading-[1.2] text-foreground md:text-[2.2rem] lg:text-[2.5rem]">
            At a <span className="italic">Glance</span>
          </h2>
        </div>

        <div className="mx-auto mb-10 grid max-w-5xl grid-cols-1 gap-7 sm:mb-14 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-8">
          {accolades.map((award, i) => (
            <div key={award.name} data-reveal="slide-up" data-reveal-delay={String(380 + i * 90)} className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-border/30 md:mb-6 md:h-14 md:w-14">
                <award.icon className="h-5 w-5 text-primary/60 md:h-6 md:w-6" strokeWidth={1.2} />
              </div>
              <h3 className="luxury-heading text-lg lg:text-xl text-foreground mb-2">
                {award.name}
              </h3>
              <p className="font-light text-muted-foreground/50 text-[13px]">
                {award.detail}
              </p>
            </div>
          ))}
        </div>

        <div data-reveal="fade" data-reveal-delay="700" className="text-center">
          <div className="luxury-divider mb-8 md:mb-14" />
          <Link to="/request" className="luxury-btn-bold inline-block">
            Begin Your Inquiry
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
