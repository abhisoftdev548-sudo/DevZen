import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import SplitText from "@/components/ui/SplitText";
import { MailIcon, socialIcons, socialLabels } from "@/components/ui/Icons";
import { site, type SocialKey } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} — hackathons, projects or just to say hello.`,
};

export default function ContactPage() {
  const socials = (Object.keys(site.socials) as SocialKey[]).filter((k) => site.socials[k]);

  return (
    <div className="pt-36 sm:pt-44">
      <div className="container-x grid gap-16 pb-8 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-7 flex items-center gap-3" data-reveal="">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" /> Contact
          </p>
          <h1 className="display text-[clamp(2.8rem,7vw,6.4rem)]">
            <SplitText text="Let's ~talk." className="block" />
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-white/65" data-reveal="">
            Have a project idea, a hackathon to team up on, or a question? Send us a message and we&apos;ll reply as soon as we can.
          </p>

          <div className="mt-12 space-y-8" data-reveal="">
            {site.email && (
              <div>
                <h2 className="eyebrow">Email</h2>
                <a href={`mailto:${site.email}`} className="mt-3 inline-flex items-center gap-3 text-xl font-semibold hover:text-violet-soft">
                  <MailIcon className="h-5 w-5" /> {site.email}
                </a>
              </div>
            )}

            <div>
              <h2 className="eyebrow">Elsewhere</h2>
              {socials.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-3">
                  {socials.map((key) => {
                    const Icon = socialIcons[key];
                    return (
                      <li key={key}>
                        <a
                          href={site.socials[key]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-12 items-center gap-2.5 rounded-full border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-white hover:bg-white hover:text-black"
                        >
                          <Icon className="h-[18px] w-[18px]" />
                          {socialLabels[key]}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-white/45">
                  Team social links will appear here. Add them in <code className="font-mono text-white/70">.env.local</code>.
                </p>
              )}
            </div>
          </div>
        </div>

        <div data-reveal="">
          <ContactForm />
          <p id="privacy" className="mt-8 scroll-mt-32 max-w-md text-xs leading-relaxed text-white/40">
            <span className="font-semibold text-white/60">Privacy.</span> Messages are delivered through Formspree. We only use
            the details you share to reply to you, and we don&apos;t sell or share them.
          </p>
        </div>
      </div>
    </div>
  );
}
