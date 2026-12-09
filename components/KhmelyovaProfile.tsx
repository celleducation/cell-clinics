import Image from "next/image";
import {ArrowUpRight} from "lucide-react";
import {ClinicProfileLabel} from "@/components/ClinicProfileLabel";
import {SectionHeading} from "@/components/ui/SectionHeading";
import {khmelyovaCopy} from "@/content/khmelyova";
import type {Clinic} from "@/content/clinics";
import {jsonLd, SITE_URL} from "@/lib/seo";
import shared from "./SchmookProfile.module.css";
import styles from "./LeeProfile.module.css";
import profile from "./KhmelyovaProfile.module.css";

export function KhmelyovaProfile({clinic, locale}: {clinic: Clinic; locale: string}) {
  const c = khmelyovaCopy[locale as keyof typeof khmelyovaCopy];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLd({
      "@context": "https://schema.org", "@type": "Physician",
      name: clinic.name, url: `${SITE_URL}/${locale}/network/${clinic.slug}`,
      image: `${SITE_URL}/clinics/alina-khmelyova/portrait.webp`,
      telephone: clinic.phone, sameAs: clinic.website,
      address: {"@type": "PostalAddress", streetAddress: "Hohlstrasse 532", postalCode: "8048", addressLocality: "Zürich", addressCountry: "CH"}
    })}} />
    <section className={shared.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div>
          <ClinicProfileLabel clinic={clinic} locale={locale} />
          <h1 className="display">Dr. med. (UA) Alina Khmelyova</h1>
          <p className={styles.role}>{c.role}</p>
          <p className="lead">{c.intro}</p>
          <div className="button-row">
            <a className="button button-primary button-lg" href="#contact">{c.book}</a>
            <a className="button button-secondary" href={clinic.website} target="_blank" rel="noopener noreferrer">{c.website}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <Image className={styles.portrait} src="/clinics/alina-khmelyova/portrait.webp" alt={clinic.practitioner} width={1200} height={1200} sizes="(max-width: 800px) 92vw, 400px" priority />
      </div>
    </section>
    <section className={profile.overview}>
      <div className={`container ${profile.overviewGrid}`}>
        <article className={`${shared.card} ${profile.story}`}>
          <h2 className="section-title">{c.aboutTitle}</h2>
          {c.bio.map(text => <p key={text}>{text}</p>)}
        </article>
        <article className={`${shared.card} ${profile.focus}`}>
          <h2 className="section-title">{c.focusTitle}</h2>
          <p>{c.focusIntro}</p>
          <ul className={profile.topics}>
            {c.topics.map(title => <li key={title}>{title}</li>)}
          </ul>
          <Image className={profile.focusGraphic} src="/images/cell-science/cell-regulation.webp" alt="" width={1400} height={788} sizes="(max-width: 800px) 85vw, 430px" />
        </article>
      </div>
    </section>
    <section className="section">
      <div className={`container ${shared.detailsGrid}`}>
        <div className={shared.card}>
          <Image className={shared.detailGraphic} src="/images/cellclinic-diagnostics.png" alt="" width={1415} height={1086} sizes="(max-width: 800px) 85vw, 500px" />
          <SectionHeading title={c.practiceTitle} /><p>{c.practiceText}</p>
        </div>
        <div className={shared.card}>
          <Image className={shared.detailGraphic} src="/images/cellclinic-mitochondria.png" alt="" width={1672} height={934} sizes="(max-width: 800px) 85vw, 500px" />
          <SectionHeading title={c.approachTitle} /><p>{c.approachText}</p>
        </div>
      </div>
    </section>
    <section className={profile.gallerySection} aria-labelledby="practice-gallery-title">
      <div className="container">
        <h2 id="practice-gallery-title" className="section-title">{c.galleryTitle}</h2>
        <div className={profile.gallery}>
          {(["waiting-area", "reception", "consultation-room"] as const).map((photo, index) => (
            <Image key={photo} src={`/clinics/alina-khmelyova/${photo}.webp`}
              alt={c.galleryAlts[index]} width={1400} height={index === 0 ? 2100 : 933}
              sizes="(max-width: 700px) 92vw, (max-width: 1200px) 55vw, 650px" />
          ))}
        </div>
      </div>
    </section>
    <section id="contact" className="section clinic-profile-contact">
      <div className="container clinic-profile-contact-card">
        <div><h2 className="section-title">{c.contactTitle}</h2><p>{c.contactText}</p>
          <dl className={profile.facts}>
            <div><dt>{c.hoursTitle}</dt><dd>{c.hours}</dd></div>
            <div><dt>{c.languagesTitle}</dt><dd>{c.languages}</dd></div>
          </dl>
        </div>
        <address>
          <strong>{clinic.name}</strong><span>{clinic.address}</span>
          <div className="partner-contact-actions">
            <a className="button button-secondary" href={`tel:${clinic.phone?.replaceAll(" ", "")}`}>{clinic.phone}</a>
            <a className="button button-secondary" href={clinic.website} target="_blank" rel="noopener noreferrer">{c.website}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </address>
      </div>
    </section>
  </>;
}
