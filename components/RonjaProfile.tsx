import Image from "next/image";
import {ArrowUpRight} from "lucide-react";
import {SectionHeading} from "@/components/ui/SectionHeading";
import {ronjaCopy} from "@/content/ronja";
import type {Clinic} from "@/content/clinics";
import {jsonLd, SITE_URL} from "@/lib/seo";
import shared from "./SchmookProfile.module.css";
import styles from "./LeeProfile.module.css";
import visual from "./RonjaProfile.module.css";

export function RonjaProfile({clinic, locale}: {clinic: Clinic; locale: string}) {
  const c = ronjaCopy[locale as keyof typeof ronjaCopy];
  const booking = `https://connect.shore.com/bookings/for-you-holistic-medical-aesthetics/services?locale=${locale}`;
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd({
      "@context": "https://schema.org", "@type": "Physician",
      name: clinic.name, url: `${SITE_URL}/${locale}/network/${clinic.slug}`,
      image: `${SITE_URL}${clinic.images?.[0]}`,
      telephone: clinic.phone, email: clinic.contactEmail, sameAs: clinic.website,
      address: {"@type": "PostalAddress", streetAddress: "Wilhelmstraße 1", postalCode: "34117", addressLocality: "Kassel", addressCountry: "DE"}
    })}} />
    <section className={shared.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div>
          <span className="eyebrow">For You · Kassel</span>
          <h1 className="display">Dr. med. Ronja Löber-Handwerker</h1>
          <p className={styles.role}>{c.role}</p>
          <p className="lead">{c.intro}</p>
          <div className="button-row">
            <a className="button button-primary button-lg" href={booking} target="_blank" rel="noopener noreferrer">{c.book}<ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href={clinic.website} target="_blank" rel="noopener noreferrer">{c.website}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <Image className={styles.portrait} src="/clinics/ronja-loeber-handwerker/portrait.webp" alt={clinic.practitioner} width={1000} height={1116} sizes="(max-width: 800px) 92vw, 400px" priority />
      </div>
    </section>
    <section className="section">
      <div className={`container ${shared.aboutGrid}`}>
        <SectionHeading title={c.aboutTitle} />
        <p>{c.bio}</p>
      </div>
    </section>
    <section className="section section-soft">
      <div className="container">
        <SectionHeading title={c.focusTitle} intro={c.focusIntro} />
        <div className={visual.cards}>
          {c.topics.map(([title, text], index) => <article className={shared.card} key={title}>
            {index >= 4 && <Image className={visual.graphic}
              src={index === 4 ? "/images/cell-science/digestion.webp" : "/images/cell-science/cell-regulation.webp"}
              alt="" width={1400} height={788} sizes="(max-width: 700px) 90vw, 560px" />}
            <h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>
      </div>
    </section>
    <section id="contact" className="section clinic-profile-contact">
      <div className="container clinic-profile-contact-card">
        <div><h2 className="section-title">{c.contactTitle}</h2><p>{c.contactText}</p></div>
        <address>
          <strong>{clinic.name}</strong><span>{clinic.practitioner}</span><span>{clinic.address}</span>
          <div className="partner-contact-actions">
            <a className="button button-secondary" href={booking} target="_blank" rel="noopener noreferrer">{c.book}<ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href={`tel:${clinic.phone?.replaceAll(" ", "")}`}>{clinic.phone}</a>
            <a className="button button-secondary" href={`mailto:${clinic.contactEmail}`}>{c.email}</a>
            <a className="button button-secondary" href={clinic.website} target="_blank" rel="noopener noreferrer">{c.website}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </address>
      </div>
    </section>
  </>;
}
