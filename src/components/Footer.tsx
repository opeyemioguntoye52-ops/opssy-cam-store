import {
  Aperture,
  Clock,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { CategoryId } from '../data/catalog';
import { STORE, buildWhatsAppUrl, scrollToSection } from '../utils/format';

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
}

const FOOTER_TRUST = [
  {
    icon: MapPin,
    title: 'Ikeja Storefront',
    subtitle: 'Walk in to inspect shutter, glass, and autofocus before payment.',
  },
  {
    icon: Truck,
    title: 'Same-Day Dispatch',
    subtitle: 'Tracked Lagos courier delivery and scheduled interstate shipping.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Trade-Ins',
    subtitle: 'Upgrade clean Canon, Sony, Nikon, or Fujifilm bodies and lenses.',
  },
  {
    icon: Lock,
    title: 'Verified Hardware',
    subtitle: 'Serial-checked gear backed by honest opssyimages store warranty.',
  },
];

export function Footer({ onSelectCategory }: FooterProps) {
  const whatsAppUrl = buildWhatsAppUrl(
    `Hello ${STORE.name}, I'd like to ask about camera gear availability or visit your Ikeja store.`
  );

  const handleCategoryNav = (category: CategoryId) => {
    onSelectCategory(category);
    scrollToSection('featured-gear');
  };

  return (
    <footer id="contact" className="bg-[#f3f5f8]">
      {/* Rounded dark reassurance bar echoing the bottom bar in the reference */}
      <div className="mx-auto max-w-[1280px] px-4 pb-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.08] bg-[#070b12] px-6 py-7 text-white sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {FOOTER_TRUST.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-3.5 lg:px-6 ${
                    idx === 0 ? 'lg:pl-0' : ''
                  } ${idx > 0 ? 'lg:border-l lg:border-white/[0.08]' : ''}`}
                >
                  <Icon
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#f58220]"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14px] font-bold text-white">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main grounded dark footer with contact details & hours */}
      <div className="border-t border-white/[0.08] bg-[#070b12] text-slate-300">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#f58220]/70 text-[#f58220]">
                  <Aperture className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="text-[19px] font-bold tracking-[-0.02em] text-white">
                  {STORE.name}
                </span>
              </div>
              <p className="mt-3.5 max-w-[38ch] text-sm leading-relaxed text-slate-400">
                Independent camera and cinema equipment store in Ikeja, Lagos.
                Brand new and certified pre-owned bodies, lenses, gimbals, and audio gear.
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="h-4 w-4 text-[#f58220]" aria-hidden="true" />
                <span>Every pre-owned unit is shutter- and optics-tested in store.</span>
              </div>
            </div>

            {/* Catalog column */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                Shop Gear
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryNav('mirrorless-bodies')}
                    className="transition-colors hover:text-[#f58220]"
                  >
                    Mirrorless &amp; DSLR Bodies
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryNav('lenses')}
                    className="transition-colors hover:text-[#f58220]"
                  >
                    Lenses &amp; Optics
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryNav('cinema-video')}
                    className="transition-colors hover:text-[#f58220]"
                  >
                    Cinema &amp; Video Cameras
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryNav('drones-gimbals')}
                    className="transition-colors hover:text-[#f58220]"
                  >
                    Drones &amp; Gimbals
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategoryNav('pre-owned')}
                    className="transition-colors hover:text-[#f58220]"
                  >
                    Certified Pre-Owned
                  </button>
                </li>
              </ul>
            </div>

            {/* Store & Contact column */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                Visit &amp; Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#f58220]"
                    aria-hidden="true"
                  />
                  <span>{STORE.addressLine}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#f58220]"
                    aria-hidden="true"
                  />
                  <span>{STORE.pickupHours}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#f58220]"
                    aria-hidden="true"
                  />
                  <a
                    href={STORE.telHref}
                    className="tabular-nums transition-colors hover:text-white"
                  >
                    {STORE.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#f58220]"
                    aria-hidden="true"
                  />
                  <a
                    href={STORE.mailtoHref}
                    className="transition-colors hover:text-white"
                  >
                    {STORE.email}
                  </a>
                </li>
                <li className="pt-1">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#f58220] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#e06d0e]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {STORE.name}. All rights reserved.</p>
            <p>{STORE.location} · Direct sales, trade-ins &amp; sourcing</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
