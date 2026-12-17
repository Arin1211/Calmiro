import Link from "next/link";
import Image from "next/image";

const BOOKING_URL  = "https://form.jotform.com/261215540830044";
const WHATSAPP_URL = "https://wa.me/918317434946";
const EMAIL        = "calmiroin@gmail.com"; // replace with real email

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-ink-900 text-white pb-24 md:pb-8"
      id="footer"
      aria-label="Site footer"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/images/new-logo_bg.png"
                alt="Calmiro logo"
                width={38}
                height={38}
                className="object-contain brightness-0 invert opacity-80"
              />
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Online therapy & counselling in India · Mental health support · Emotional wellbeing
            </p>
            <p className="text-white/30 text-xs">
              A safe, private, judgment-free space with Bhumika MU.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">Navigate</p>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2.5">
                {[
                  { label: "About",            href: "#about"    },
                  { label: "What I Help With", href: "#expertise" },
                  { label: "How It Works",     href: "#how-it-works" },
                  { label: "Sessions",         href: "#sessions"  },
                  { label: "FAQ",              href: "#faq"       },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-white/55 hover:text-white/90 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">Connect</p>
            <ul className="space-y-3">
              <li>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white/90 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <rect x="1.5" y="2.5" width="11" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M4 5.5l3 2.5 3-2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  Book a Session
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white/90 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`https://mail.google.com/mail/u/0/?to=${EMAIL}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white/90 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                    <path d="M2 4l5 4 5-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                  {EMAIL}
                </a>
              </li>
            </ul>

            {/* Privacy policy */}
            <div className="mt-6">
              <Link
                href="/privacy"
                className="text-xs text-white/30 hover:text-white/60 underline underline-offset-2 transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8">
          <p className="text-white/25 text-xs text-center sm:text-left">
            © {year} Calmiro. All rights reserved.
          </p>
          <p className="text-white/20 text-xs text-center">
            A safe space for your mental health journey.
          </p>
        </div>
      </div>
    </footer>
  );
}
