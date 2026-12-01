import PropertyPicture from "@/components/PropertyPicture";
import { antiguaBellaAbout } from "@/data/antiguabellaMedia";

const IntroSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 md:gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p data-reveal="slide-up" data-reveal-delay="120" className="luxury-subheading text-primary/60 mb-4">The Villas</p>
            <h2 data-reveal="slide-up" data-reveal-delay="220" className="luxury-heading mb-5 text-[clamp(1.85rem,7vw,2.15rem)] leading-[1.15] text-foreground md:mb-7 md:text-4xl lg:text-[2.75rem] lg:leading-[1.18]">
              Two Neighboring
              <br />
              <span className="italic">Villas</span>
            </h2>
            <div data-reveal="fade" data-reveal-delay="340" className="luxury-divider mx-0 mb-5 md:mb-7" />
            <div data-reveal="slide-up" data-reveal-delay="420">
              <p className="luxury-body text-muted-foreground mb-5">
                AntiguaBella and AntiguaSoleil are neighboring vacation villas
                in Jennings New Extension, just outside Jolly Harbour (not
                within it), Antigua and Barbuda. Each can be booked on its own.
                Together they offer six bedrooms and four bathrooms.
              </p>
              <p className="luxury-body text-muted-foreground/60 mb-5 text-[14px] leading-[1.8]">
                Each single-story villa has three bedrooms, two bathrooms, one
                kitchen and one living room. The property is fully fenced and
                secluded, with ocean views from patios and bedrooms.
              </p>
              <p className="luxury-body text-muted-foreground/60 text-[14px] leading-[1.8]">
                Shared by both villas: a swimming pool for villa guests only (3
                feet to 6 feet deep), a backyard patio and entertaining area, a
                gazebo, a swinging chair at the front and a fruit garden (fruit
                is seasonal).
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border/15">
            <div data-reveal="settle" data-reveal-delay="350">
              <PropertyPicture
                photo={antiguaBellaAbout}
                alt={antiguaBellaAbout.alt}
                sizes="(max-width: 1024px) 100vw, 50vw"
                pictureClassName="block w-full"
                className="aspect-[4/3] h-auto w-full object-cover object-[center_45%] sm:aspect-auto sm:h-[380px] lg:h-[560px] lg:object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
