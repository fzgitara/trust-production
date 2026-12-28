import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { site, waLink } from "@/lib/site";
import { localeAlternates, ogImage } from "@/lib/seo";
import { getEvent } from "@/content/events";
import { serviceFacts } from "@/content/services";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/shared/Section";
import Button from "@/components/shared/Button";
import IKImage from "@/components/shared/IKImage";
import JsonLd from "@/components/shared/JsonLd";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.keys(serviceFacts).map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const dict = await getDictionary(locale);
  const service = dict.services.items.find((item) => item.id === slug);
  if (!service?.page) return {};

  const { title, description } = service.page;
  const alternates = localeAlternates(locale, `/services/${slug}`);
  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      images: [ogImage(service.imagePublicId)],
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
    },
  };
}

/** Service page: description, equipment used, related events, WhatsApp CTA. */
export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const service = dict.services.items.find((item) => item.id === slug);
  const facts = serviceFacts[slug];
  if (!service?.page || !facts) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.page.title,
    description: service.page.description,
    url: `${site.baseUrl}/${locale}/services/${slug}`,
    areaServed: site.serviceCities,
    provider: { "@type": "LocalBusiness", name: site.name, url: site.baseUrl },
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <Header locale={locale} dictionary={dict} />
      <main id="main">
        <Section className="pt-32 sm:pt-36">
          <Link
            href={`/${locale}#services`}
            className="text-sm text-mist-300 hover:text-signal-400"
          >
            ← {dict.servicePage.back}
          </Link>

          <div className="mt-6 max-w-2xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-mist-100 sm:text-5xl">
              {service.page.title}
            </h1>
            {service.page.body.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-mist-200">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl bg-ink-800">
            <IKImage
              publicId={service.imagePublicId}
              alt={service.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 1100px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-xl font-bold text-mist-100">
                {dict.servicePage.equipment}
              </h2>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-mist-200">
                {facts.equipment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-mist-100">
                {dict.servicePage.events}
              </h2>
              <ul className="mt-4 space-y-2">
                {facts.eventSlugs.map((eventSlug) => {
                  const event = getEvent(eventSlug);
                  return event ? (
                    <li key={eventSlug}>
                      <Link
                        href={`/${locale}/events/${eventSlug}`}
                        className="text-mist-200 hover:text-signal-400"
                      >
                        {event.name} · {event.venue}, {event.city}
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </div>

          <div className="mt-14">
            <Button
              href={waLink(`${dict.cta.enquireMessage} ${service.title}`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.ctaBand.primaryLabel}
            </Button>
          </div>
        </Section>
      </main>
      <Footer locale={locale} dictionary={dict} />
    </>
  );
}
