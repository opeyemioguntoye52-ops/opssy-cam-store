import {
  ArrowRight,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import { HERO_IMAGE, TRUST_ITEMS } from '../data/catalog';
import { STORE, buildWhatsAppUrl, scrollToSection } from '../utils/format';

interface HeroProps {
  onShopCameras: () => void;
}

const TRUST_ICONS = {
  tested: ShieldCheck,
  warranty: CheckCircle2,
  dispatch: Truck,
  tradein: RefreshCw,
} as const;

export function Hero({ onShopCameras }: HeroProps) {
  const whatsAppHref = buildWhatsAppUrl(
    `Hello ${STORE.name}, I'm looking to order camera gear from your Ikeja store. What's currently in stock?`
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#070b12] text-white"
    >
      {/* Subtle diagonal amber lighting beams matching the reference hero */}
      <div
        className="hero-light-beam pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-[18%] h-[520px] w-[2px] rotate-[34deg] hero-orange-slash opacity-55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[4%] top-[44%] h-[360px] w-[2px] rotate-[34deg] hero-orange-slash opacity-35"
        aria-hidden="true"
      />

      {/* Main hero split grid */}
      <div className="relative mx-auto max-w-[1280px] px-4 pb-10 pt-12 sm:px-6 sm:pt-14 lg:px-8 lg:pb-12 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left copy column */}
          <div className="z-10 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f58220] sm:text-[13px]">
              Ikeja, Lagos · Camera &amp; Cinema Hardware
            </p>

            <h1 className="mt-4 max-w-xl text-balance text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              Sharp Bodies.
              <span className="mt-1 block text-[#f58220]">Serious Glass.</span>
            </h1>

            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.65] text-slate-300 sm:text-base">
              Canon, Sony, DJI, and production audio rigs stocked locally in Ikeja.
              Every shutter, sensor, and autofocus motor is tested before pickup or
              same-day Lagos dispatch.
            </p>

            {/* Primary & Secondary CTAs matching reference button style */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onShopCameras}
                className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-[#f58220] px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#e06d0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b12]"
              >
                <span>Shop Cameras</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-lg border border-white/25 bg-white/[0.03] px-5 text-[15px] font-medium text-white transition-colors duration-150 hover:border-[#f58220]/70 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220]"
              >
                <MessageCircle className="h-4 w-4 text-[#f58220]" aria-hidden="true" />
                <span>WhatsApp to Order</span>
              </a>
            </div>

            {/* Grounded store info strip instead of fake star ratings */}
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-400 sm:text-[13px]">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="font-medium text-slate-200 underline-offset-4 transition-colors hover:text-[#f58220] hover:underline"
              >
                14 Otigba Street, Ikeja
              </button>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Mon–Sat, 9 AM – 6:30 PM</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <a
                href={STORE.telHref}
                className="tabular-nums text-slate-200 transition-colors hover:text-[#f58220]"
              >
                {STORE.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right visual showcase column */}
          <div className="relative lg:col-span-6">
            {/* Subtle corner script note matching reference right-side accent */}
            <p
              className="font-script-accent pointer-events-none absolute -top-2 right-2 z-20 hidden -rotate-6 text-right text-[28px] leading-[1.05] text-slate-200/85 sm:block"
              aria-hidden="true"
            >
              Tested Before
              <br />
              Delivery
            </p>

            <div className="relative mx-auto flex max-w-[540px] flex-col items-center">
              <div className="relative z-10 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f17] sm:aspect-[16/11]">
                <img
                  src={HERO_IMAGE}
                  alt="Caged mirrorless camera body with Godox dual wireless microphone mounted on tripod"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                {/* Subtle vignette so dark edges melt cleanly into obsidian canvas */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#070b12]/70 via-transparent to-[#070b12]/25"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070b12]/80 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Lit amber studio pedestal line echoing reference stage */}
              <div
                className="hero-pedestal-ring -mt-2 h-3.5 w-[90%] rounded-[100%] bg-gradient-to-b from-[#171d29] to-[#070b12]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Minimal 4-column Trust Strip directly below Hero matching reference */}
      <div className="border-t border-white/[0.08] bg-[#0a0f18]">
        <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = TRUST_ICONS[item.id];
              return (
                <div
                  key={item.id}
                  className={`flex items-start gap-3.5 lg:px-6 ${
                    idx === 0 ? 'lg:pl-0' : ''
                  } ${
                    idx > 0 ? 'lg:border-l lg:border-white/[0.08]' : ''
                  }`}
                >
                  <Icon
                    className="mt-0.5 h-7 w-7 shrink-0 text-[#f58220]"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14px] font-semibold leading-snug text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-slate-400">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
