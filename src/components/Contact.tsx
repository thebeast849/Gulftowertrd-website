import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "../data/catalog";
import { Reveal, SectionHeading } from "./ui";

function MapIllustration() {
  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-ink/10 bg-steel shadow-[0_20px_52px_rgba(11,31,51,0.25)]">
      <iframe
        title="Gulf Tower Trading Co. LLC on Google Maps"
        src="https://www.google.com/maps?q=25.8046643,55.9793467&z=17&output=embed"
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <a
        href={CONTACT.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="btn absolute right-4 bottom-4 bg-ink px-4 py-2.5 text-cream shadow-xl hover:bg-steel"
      >
        <MapPin className="h-4 w-4 text-amber" />
        Get directions
      </a>
    </div>
  );
}

export default function Contact() {
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
    "Hello Gulf Tower Trading! I'd like a quotation."
  )}`;
  return (
    <section id="contact" className="scroll-mt-20 border-t border-ink/8 bg-cream py-24">
      <div className="container-x">
        <SectionHeading
          overline="Get in touch"
          title={<>Contact Us</>}
          sub="We're here to help with all your hardware needs."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <div className="h-full rounded-2xl border border-ink/8 bg-white p-7 shadow-[0_10px_36px_rgba(11,31,51,0.08)] sm:p-8">
              <h3 className="font-display text-xl font-black text-ink uppercase">Get In Touch</h3>
              <div className="mt-2 h-1 w-12 rounded-full bg-amber" />

              <div className="mt-7 space-y-6">
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber/15 text-rust">
                    <Phone className="h-4.5 w-4.5" />
                  </span>
                  <div className="text-sm">
                    {CONTACT.phones.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/\s/g, "")}`}
                        className="block py-0.5 font-semibold text-ink/80 transition-colors hover:text-rust"
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber/15 text-rust">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="self-center text-sm font-semibold text-ink/80 transition-colors hover:text-rust"
                  >
                    {CONTACT.email}
                  </a>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber/15 text-rust">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <p className="self-center text-sm text-ink/70">
                    {CONTACT.addressLine1},<br />
                    {CONTACT.addressLine2}
                  </p>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber/15 text-rust">
                    <Clock className="h-4.5 w-4.5" />
                  </span>
                  <div className="self-center text-sm text-ink/70">
                    {CONTACT.hours.map((h) => (
                      <p key={h.days} className="py-0.5">
                        <span className="font-semibold text-ink/85">{h.days}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={CONTACT.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn bg-steel px-5 py-3 text-cream hover:bg-ink active:scale-95"
                >
                  <MapPin className="h-4 w-4" />
                  View on Google Maps
                </a>
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className="btn bg-[#1da851] px-5 py-3 text-white hover:bg-[#178a43] active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp us
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <MapIllustration />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
