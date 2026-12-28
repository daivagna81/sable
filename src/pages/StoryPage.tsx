import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { assetUrl } from '../utils/assetUrl';

export const StoryPage: React.FC = () => {
  return (
    <div className="bg-[#171513] pb-28 pt-32 text-[#E8DFD1] sm:pt-40">
      {/* Opening Monograph Header */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <p className="label-kicker text-[10px] text-[#C0A27E]">
            House of SABLE · Founded in Bengaluru
          </p>
          <h1 className="font-editorial mt-5 max-w-4xl text-5xl font-light leading-[1.03] text-[#E8DFD1] sm:text-7xl lg:text-[5.25rem]">
            An appreciation of the slower moments.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#E8DFD1]/68">
            SABLE was founded on a quiet conviction: specialty coffee deserves
            the same patience, material honesty, and sensory focus as fine
            perfumery, independent architecture, and slow cinema.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-16">
          <div className="sable-media-frame aspect-[16/9] w-full">
            <img
              src={assetUrl('images/story-terroir.jpg')}
              alt="Misty high-altitude Western Ghats coffee estate at early dawn"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 flex flex-wrap justify-between gap-4 text-[11px] text-[#E8DFD1]/45">
            <span>Western Ghats Shade Canopy, Chikmagalur &amp; Biligirirangana Hills</span>
            <span>Elevation 1,350 m – 1,550 m ASL</span>
          </div>
        </Reveal>
      </section>

      {/* Chapter I: Sourcing */}
      <section className="mx-auto mt-28 max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-14 border-t border-[#E8DFD1]/10 pt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="label-kicker text-[10px] text-[#C0A27E]">
              Chapter I · Provenance
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-light text-[#E8DFD1]">
              Forest-Grown Terroir
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6 text-sm leading-[1.9] text-[#E8DFD1]/72 lg:col-span-7 lg:col-start-6">
            <p>
              More than seventy percent of our seasonal harvest originates
              within Southern and Eastern India—high-altitude shade plantations
              in Chikmagalur, the wildlife-corridor sanctuaries of the
              Biligirirangana Hills, and tribal smallholder cooperatives rising
              near Deomali peak in Koraput, Odisha.
            </p>
            <p>
              Unlike exposed monoculture coffee, Indian arabica matures slowly
              beneath silver oak, pepper vine, and wild fig canopy. Longer
              ripening windows build dense cellular sugars and serene acidity.
              Alongside our Indian estates, we source rare winter micro-lots
              from Ethiopia’s Worka Sakaro washing station and chemical-free
              Swiss Water decaf from Cauca, Colombia.
            </p>
            <p>
              We purchase green lots directly above specialty farmgate
              benchmarks, sharing full roast-curve notes and cupping scores back
              with every estate partner each harvest.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Chapter II: Split Craft & Roasting */}
      <section className="mx-auto mt-28 max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="sable-media-frame aspect-[3/4] w-full">
              <img
                src={assetUrl('images/story-roastery.jpg')}
                alt="Freshly roasted specialty coffee beans cooling in SABLE cast-iron roaster drum tray"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <p className="label-kicker text-[10px] text-[#C0A27E]">
              Chapter II · The Roastery
            </p>
            <h2 className="font-editorial mt-4 text-4xl font-light leading-tight text-[#E8DFD1] sm:text-5xl">
              Twelve kilograms at a time. Never rushed.
            </h2>
            <div className="mt-8 space-y-5 text-sm leading-[1.85] text-[#E8DFD1]/70">
              <p>
                Every SABLE coffee is roasted on our cast-iron 12-kilogram drum
                roaster in Indiranagar. Cast iron transfers heat softly and
                steadily, preventing scorched exteriors while developing deep
                sweetness through the bean’s core.
              </p>
              <p>
                After dropping into the cooling tray, beans rest in light-proof
                aroma-valve hoppers for 48 to 72 hours before being packed into
                our signature obsidian canisters with textured cotton specimen
                labels.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-8 border-t border-[#E8DFD1]/10 pt-8">
              <div>
                <dt className="label-kicker text-[9px] text-[#E8DFD1]/45">
                  Batch Capacity
                </dt>
                <dd className="font-editorial mt-2 text-3xl text-[#C0A27E]">
                  12 kg
                </dd>
              </div>
              <div>
                <dt className="label-kicker text-[9px] text-[#E8DFD1]/45">
                  Post-Roast Rest
                </dt>
                <dd className="font-editorial mt-2 text-3xl text-[#C0A27E]">
                  48 – 72 hrs
                </dd>
              </div>
              <div>
                <dt className="label-kicker text-[9px] text-[#E8DFD1]/45">
                  Cupping Floor
                </dt>
                <dd className="font-editorial mt-2 text-3xl text-[#C0A27E]">
                  86.5+ pts
                </dd>
              </div>
              <div>
                <dt className="label-kicker text-[9px] text-[#E8DFD1]/45">
                  Dispatch Cadence
                </dt>
                <dd className="font-editorial mt-2 text-3xl text-[#C0A27E]">
                  Mon &amp; Thu
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Chapter III: The Tasting Room */}
      <section className="mt-32 border-t border-[#E8DFD1]/10 bg-[#1B1714] py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Chapter III · Indiranagar Tasting Room
              </p>
              <h2 className="font-editorial mt-4 text-4xl font-light leading-tight text-[#E8DFD1] sm:text-5xl">
                Quiet architecture for unhurried tasting.
              </h2>
              <p className="mt-6 text-sm leading-[1.85] text-[#E8DFD1]/70">
                Carved out of basalt stone, blackened oak, and brushed bronze on
                12th Main, our Bengaluru tasting room pours filter flights,
                calibrated single-origin espresso, and hand-thrown stoneware
                editions without wifi noise or rush.
              </p>
              <div className="mt-8 space-y-2 border-l border-[#C0A27E]/45 pl-5 text-xs text-[#E8DFD1]/75">
                <p>No. 42, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru</p>
                <p className="text-[#E8DFD1]/50">
                  Tuesday – Sunday · 08:00 – 20:00 IST (Closed Mondays for production roasting)
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-6">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-3 bg-[#E8DFD1] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
                >
                  Explore the Collection
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/journal"
                  className="sable-link text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1]/75 hover:text-[#C0A27E]"
                >
                  Read The Journal
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <div className="sable-media-frame aspect-[4/3] w-full">
                <img
                  src={assetUrl('images/journal-monsoon.jpg')}
                  alt="Coffee grower's hands cradling freshly harvested deep burgundy coffee cherries"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
