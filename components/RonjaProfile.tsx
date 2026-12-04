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
      address: {"@type": "PostalAddress", streetAddress: "Wilhelmsstraße 1", postalCode: "34117", addressLocality: "Kassel", addressCountry: "DE"}
    })}} />
    <section className={shared.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div>
          <span className="eyebrow">For You · {c.locations}</span>
          <h1 className="display">Dr. med. Ronja Löber-Handwerker</h1>
          <p className={styles.role}>{c.role}</p>
          <p className="lead">{c.intro}</p>
          <div className="button-row">
            <a className="button button-primary button-lg" href={booking} target="_blank" rel="noopener noreferrer">{c.book}<ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href={clinic.website} target="_blank" rel="noopener noreferrer">{c.website}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <Image className={`${styles.portrait} ${visual.portrait}`} src="/clinics/ronja-loeber-handwerker/portrait-new.webp" alt={clinic.practitioner} width={900} height={1600} sizes="(max-width: 800px) 92vw, 400px" priority />
      </div>
    </section>
    <section className="section">
      <div className={`container ${shared.visitGrid}`}>
        <Image className={visual.consultation} src="/clinics/ronja-loeber-handwerker/consultation.webp" alt={c.photoAlts[0]} width={900} height={1600} sizes="(max-width: 800px) 90vw, 460px" />
        <div><Image className={visual.logo} src="/clinics/ronja-loeber-handwerker/logo.webp" alt="For You – Holistic Medical Aesthetics" width={320} height={213} />
          <SectionHeading title={c.aboutTitle} /><p>{c.bio}</p><p>{c.languages}</p></div>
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
    <section className="section">
      <div className={`container ${visual.gallery}`}>
        {["treatment", "preparation", "treatment-detail"].map((photo, index) => <Image
          key={photo} src={`/clinics/ronja-loeber-handwerker/${photo}.webp`}
          alt={c.photoAlts[index + 1]} width={index === 2 ? 295 : 900} height={index === 2 ? 640 : 1600}
          sizes="(max-width: 700px) 90vw, 380px" />)}
      </div>
    </section>
    <section id="contact" className="section clinic-profile-contact">
      <div className="container clinic-profile-contact-card">
        <div><h2 className="section-title">{c.contactTitle}</h2><p>{c.contactText}</p><p>{c.hours}</p><p>{c.mallorca}</p></div>
        <address>
          <strong>{clinic.name}</strong><span>{clinic.practitioner}</span><span>{clinic.address}</span>
          <div className="partner-contact-actions">
            <a className="button button-secondary" href="https://wa.me/491759625216" target="_blank" rel="noopener noreferrer">{c.whatsapp}<ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href={booking} target="_blank" rel="noopener noreferrer">{c.book}<ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href={`tel:${clinic.phone?.replaceAll(" ", "")}`}>{clinic.phone}</a>
            <a className="button button-secondary" href={`mailto:${clinic.contactEmail}`}>{c.email}</a>
            <a className="button button-secondary" href={clinic.website} target="_blank" rel="noopener noreferrer">{c.website}<ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href="https://www.instagram.com/holistic_medical_aesthetics/" target="_blank" rel="noopener noreferrer">Instagram<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </address>
      </div>
      <div className={`container ${visual.signature}`}>
        <Image src="/clinics/ronja-loeber-handwerker/signature.png" alt={c.signatureAlt} width={320} height={108} sizes="280px" />
        <p>{clinic.practitioner}</p>
      </div>
    </section>
  </>;
}
