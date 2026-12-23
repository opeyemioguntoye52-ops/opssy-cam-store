import { ArrowRight } from 'lucide-react';
import { TRADE_IN_IMAGE } from '../data/catalog';
import { STORE, buildWhatsAppUrl } from '../utils/format';

export function TradeInBanner() {
  const tradeInUrl = buildWhatsAppUrl(
    `Hello ${STORE.name}, I'd like to trade in or request a quote for sourcing camera gear. Here's what I have / need:`
  );

  return (
    <section id="trade-in" className="bg-[#f3f5f8] py-4">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#070b12] text-white">
          {/* Warm diagonal studio accent rays mirroring the reference mid-page banner */}
          <div
            className="hero-light-beam pointer-events-none absolute inset-0 opacity-85"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 right-[28%] h-[340px] w-[2px] rotate-[34deg] hero-orange-slash opacity-60"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-8 px-6 py-9 sm:px-10 sm:py-11 lg:grid-cols-12 lg:px-14 lg:py-12">
            {/* Left copy */}
            <div className="z-10 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f58220] sm:text-[13px]">
                Trade-In &amp; Special Sourcing
              </p>
              <h2 className="mt-3 text-balance text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">
                Upgrade Your <span className="text-[#f58220]">Kit.</span>
              </h2>
              <p className="mt-3 max-w-[44ch] text-sm leading-[1.6] text-slate-300 sm:text-[15px]">
                Bring your clean Canon, Sony, Nikon, or Fujifilm body or lens to our
                Ikeja counter for a same-day valuation — or send a model name and we
                will source cinema glass and lighting directly.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={tradeInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#f58220] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#e06d0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b12]"
                >
                  <span>Start a Trade-In</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={STORE.telHref}
                  className="text-sm font-medium text-slate-200 underline-offset-4 transition-colors hover:text-[#f58220] hover:underline tabular-nums"
                >
                  Call {STORE.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Right dark lens showcase */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto flex max-w-[440px] items-center justify-center lg:ml-auto lg:mr-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                  <img
                    src={TRADE_IN_IMAGE}
                    alt="Multi-coated wide-angle cinema lens under dark studio lighting"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070b12]/70 via-transparent to-[#070b12]/30"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <p
                className="font-script-accent pointer-events-none absolute -top-3 right-0 hidden -rotate-6 text-right text-[24px] leading-[1.05] text-slate-200/80 xl:block"
                aria-hidden="true"
              >
                Fair Value
                <br />
                Fast Swaps
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
