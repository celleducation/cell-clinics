import Image from "next/image";
import {ArrowUpRight} from "lucide-react";
import {ClinicProfileLabel} from "@/components/ClinicProfileLabel";
import {SectionHeading} from "@/components/ui/SectionHeading";
import {leeCopy} from "@/content/lee";
import type {Clinic} from "@/content/clinics";
import {jsonLd, SITE_URL} from "@/lib/seo";
import shared from "./SchmookProfile.module.css";
import styles from "./LeeProfile.module.css";

export function LeeProfile({clinic, locale}: {clinic: Clinic; locale: string}) {
  const c = leeCopy[locale as keyof typeof leeCopy];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd({
      "@context": "https://schema.org", "@type": "Physician",
      name: clinic.name, url: `${SITE_URL}/${locale}/network/${clinic.slug}`,
      image: `${SITE_URL}/clinics/youn-ju-lee/portrait.webp`,
      telephone: clinic.phone, email: clinic.contactEmail, sameAs: clinic.website,
      address: {"@type": "PostalAddress", streetAddress: "Rhönplatz 2", postalCode: "34134", addressLocality: "Kassel", addressCountry: "DE"}
    })}} />
    <section className={shared.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div>
          <ClinicProfileLabel clinic={clinic} locale={locale} />
          <h1 className="display">Dr. med. Youn-Ju Lee</h1>
          <p className={styles.role}>{c.role}</p>
          <p className="lead">{c.intro}</p>
          <div className="button-row">
            <a className="button button-primary button-lg" href="#contact">{c.book}</a>
            <a className="button button-secondary" href={clinic.website} target="_blank" rel="noopener noreferrer">{c.website}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <Image className={styles.portrait} src="/clinics/youn-ju-lee/portrait.webp" alt={c.portraitAlt} width={640} height={960} sizes="(max-width: 800px) 92vw, 400px" priority />
      </div>
    </section>
    <section className="section">
      <div className={`container ${shared.aboutGrid}`}>
        <SectionHeading title={c.aboutTitle} />
        <div>{c.bio.map(text => <p key={text}>{text}</p>)}</div>
      </div>
    </section>
    <section className="section section-soft">
      <div className="container">
        <div className={shared.focusOverview}>
          <div><SectionHeading title={c.focusTitle} /><p className={shared.intro}>{c.focusIntro}</p></div>
          <Image className={shared.focusGraphic} src="/images/cell-science/digestion.webp" alt="" width={1400} height={788} sizes="(max-width: 800px) 92vw, 460px" />
        </div>
        <div className={shared.cards}>
          {c.topics.map(([title, text]) => <article className={shared.card} key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>
    <section className="section">
      <div className={`container ${shared.detailsGrid}`}>
        <div className={shared.card}>
          <Image className={shared.detailGraphic} src="/images/cellclinic-diagnostics.png" alt="" width={1415} height={1086} sizes="(max-width: 800px) 85vw, 500px" />
          <SectionHeading title={c.qualTitle} />
          <ul className={shared.services}>{c.qualifications.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className={shared.card}>
          <Image className={shared.detailGraphic} src="/images/cellclinic-mitochondria.png" alt="" width={1672} height={934} sizes="(max-width: 800px) 85vw, 500px" />
          <SectionHeading title={c.networkTitle} /><p>{c.networkText}</p>
        </div>
      </div>
    </section>
    <section className="section section-soft">
      <div className="container">
        <SectionHeading title={c.firstTitle} />
        <div className={shared.cards}>
          {c.steps.map(([title, text]) => <article className={shared.card} key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
        <div className={styles.fees}>
          <h3>{c.costTitle}</h3><p>{c.costText}</p>
          <a className="button button-secondary" href="https://praxis-dr-lee-kassel.de/erstgespraech/" target="_blank" rel="noopener noreferrer">{c.details}<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
    <section id="contact" className="section clinic-profile-contact">
      <div className="container clinic-profile-contact-card">
        <div><h2 className="section-title">{c.contactTitle}</h2><p>{c.contactText}</p></div>
        <address>
          <strong>{clinic.name}</strong><span>{clinic.address}</span>
          <div className="partner-contact-actions">
            <a className="button button-secondary" href={`tel:${clinic.phone?.replaceAll(" ", "")}`}>{clinic.phone}</a>
            <a className="button button-secondary" href={`mailto:${clinic.contactEmail}`}>{c.book}</a>
            <a className="button button-secondary" href={clinic.website} target="_blank" rel="noopener noreferrer">{c.website}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <a href={`mailto:${clinic.contactEmail}`}>{clinic.contactEmail}</a>
        </address>
      </div>
    </section>
  </>;
}
