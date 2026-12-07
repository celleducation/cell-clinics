import {KhmelyovaProfile} from "@/components/KhmelyovaProfile";
import {khmelyovaCopy} from "@/content/khmelyova";
import {RonjaProfile} from "@/components/RonjaProfile";
import {ronjaCopy} from "@/content/ronja";
import {LeeProfile} from "@/components/LeeProfile";
import {leeCopy} from "@/content/lee";
import {SchmookProfile} from "@/components/SchmookProfile";
import {schmookCopy} from "@/content/schmook";
import {ClinicProfileLabel} from "@/components/ClinicProfileLabel";
import {GoeczeProfile} from "@/components/GoeczeProfile";
import {EisenbrandtProfile} from "@/components/EisenbrandtProfile";
import {PartnerTestimonials} from "@/components/PartnerTestimonials";
import Image from "next/image";
import type {Metadata} from "next";
import {notFound, permanentRedirect} from "next/navigation";
import {Activity, ArrowUpRight, Microscope, RefreshCw, Stethoscope} from "lucide-react";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {clinics, getClinic} from "@/content/clinics";
import {pageMetadata, ORGANIZATION_ID, jsonLd as serializeJsonLd} from "@/lib/seo";
import {HealthPointProfile} from "@/components/HealthPointProfile";
import {healthPointCopy} from "@/content/health-point";
import {DunjaMartinProfile} from "@/components/DunjaMartinProfile";
import {dunjaMartinCopy} from "@/content/dunja-martin";
import {HolysamaProfile} from "@/components/HolysamaProfile";
import {holysamaCopy} from "@/content/holysama";
import {MarcStrackeProfile} from "@/components/MarcStrackeProfile";
import {marcStrackeCopy} from "@/content/marc-stracke";
import {MarcoHartlProfile} from "@/components/MarcoHartlProfile";
import {marcoHartlCopy} from "@/content/marco-hartl";
import {BucurProfile} from "@/components/BucurProfile";
import {bucurCopy} from "@/content/bucur";
import {SchmehlProfile} from "@/components/SchmehlProfile";
import {schmehlCopy} from "@/content/reinhard-schmehl";
import {MaakProfile} from "@/components/MaakProfile";
import {maakCopy} from "@/content/maak";
import {NeumeyerProfile} from "@/components/NeumeyerProfile";
import {neumeyerCopy} from "@/content/neumeyer";
import {DeganoProfile} from "@/components/DeganoProfile";
import {deganoCopy} from "@/content/degano";

export function generateStaticParams() {
  return clinics.filter((clinic) => clinic.profileAvailable).map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: {params: Promise<{locale: string; slug: string}>}): Promise<Metadata> {
  const {locale, slug} = await params;
  const clinic = getClinic(slug);
  if (!clinic?.profileAvailable) return {};
  if (slug === "alina-khmelyova-zuerich") {
    const copy = khmelyovaCopy[locale as keyof typeof khmelyovaCopy];
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro, image: "/clinics/alina-khmelyova/portrait.webp", imageWidth: 1200, imageHeight: 1200, imageAlt: clinic.practitioner});
  }
  if (slug === "ronja-loeber-handwerker-kassel") {
    const copy = ronjaCopy[locale as keyof typeof ronjaCopy];
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro, image: "/clinics/ronja-loeber-handwerker/portrait-new.webp", imageWidth: 900, imageHeight: 1600, imageAlt: clinic.practitioner});
  }
  if (slug === "youn-ju-lee-kassel") {
    const copy = leeCopy[locale as keyof typeof leeCopy];
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro, image: "/clinics/youn-ju-lee/portrait.webp", imageWidth: 640, imageHeight: 960, imageAlt: copy.portraitAlt});
  }
  if (slug === "claudia-schmook-bad-soden") {
    const copy = schmookCopy[locale as keyof typeof schmookCopy];
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro, image: "/clinics/claudia-schmook/portrait.webp", imageWidth: 1280, imageHeight: 852, imageAlt: copy.portraitAlt});
  }
  if (slug === "ivan-goecze-mintraching") {
    const t = await getTranslations({locale, namespace: "goecze"});
    return pageMetadata({locale, path: `/network/${slug}`, title: clinic.practitioner + " · " + clinic.city, description: t("intro")});
  }
  if (slug === "franziska-eisenbrandt-eggenstein-leopoldshafen") {
    const t = await getTranslations({locale, namespace: "eisenbrandt"});
    return pageMetadata({locale, path: `/network/${slug}`, title: clinic.practitioner + " · " + clinic.city, description: t("intro"), image: clinic.images?.[0], imageWidth: 796, imageHeight: 779, imageAlt: clinic.practitioner});
  }
  if (slug === "peter-degano-bendinat") {
    const copy = deganoCopy[locale as keyof typeof deganoCopy] ?? deganoCopy.de;
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro, image: "/clinics/degano/team.webp", imageWidth: 1600, imageHeight: 900, imageAlt: copy.teamAlt});
  }
  if (slug === "dres-neumeyer-eschlkam") {
    const copy = neumeyerCopy[locale as keyof typeof neumeyerCopy] ?? neumeyerCopy.de;
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro, image: "/clinics/neumeyer/team.webp", imageWidth: 1600, imageHeight: 1067, imageAlt: copy.teamAlt});
  }
  if (slug === "hopmann-maak-lemfoerde") {
    const copy = maakCopy[locale as keyof typeof maakCopy] ?? maakCopy.de;
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro});
  }
  if (slug === "reinhard-schmehl-ebersberg") {
    const copy = schmehlCopy[locale as keyof typeof schmehlCopy] ?? schmehlCopy.de;
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro});
  }
  if (slug === "elena-bucur-karlsruhe") {
    const copy = bucurCopy[locale as keyof typeof bucurCopy] ?? bucurCopy.de;
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro, image: "/clinics/bucur/portrait.webp", imageWidth: 850, imageHeight: 1166, imageAlt: "Doctor medic Elena Bucur"});
  }
  if (slug === "marco-hartl-regensburg") {
    const copy = marcoHartlCopy[locale as keyof typeof marcoHartlCopy] ?? marcoHartlCopy.de;
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro, image: "/clinics/marco-hartl/portrait.webp", imageWidth: 719, imageHeight: 1079, imageAlt: "Dr. med. Marco Hartl"});
  }
  if (slug === "marc-stracke-luebeck") {
    const copy = marcStrackeCopy[locale as keyof typeof marcStrackeCopy] ?? marcStrackeCopy.de;
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro, image: "/clinics/marc-stracke/portrait.webp", imageWidth: 1000, imageHeight: 1061, imageAlt: "Dr. med. Marc Stracke"});
  }
  if (slug === "julia-napolitano-gil-goeppingen") {
    const copy = holysamaCopy[locale as keyof typeof holysamaCopy] ?? holysamaCopy.de;
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.intro, image: "/clinics/holysama/portrait.webp", imageWidth: 1100, imageHeight: 1100, imageAlt: "Dr. med. Julia Napolitano Gil"});
  }
  if (slug === "dunja-martin-sankt-julian") {
    const copy = dunjaMartinCopy[locale as keyof typeof dunjaMartinCopy] ?? dunjaMartinCopy.de;
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.description, image: "/clinics/dunja-martin/hero-white.webp", imageAlt: copy.portraitAlt});
  }
  if (slug === "heidelinde-klein-appenzeller-land") {
    const copy = healthPointCopy[locale as keyof typeof healthPointCopy] ?? healthPointCopy.de;
    return pageMetadata({locale, path: `/network/${slug}`, title: copy.title, description: copy.description, image: "/clinics/health-point/reception.webp", imageWidth: 1500, imageHeight: 1000, imageAlt: copy.receptionAlt});
  }
  const profileKey = slug === "medivium-stuttgart"
    ? "medivium"
    : slug === "monika-brueck-mallorca"
      ? "monikaBrueck"
      : slug === "boguslaw-nikiciuk-neuruppin"
        ? "nikiciuk"
        : slug === "mihriban-ciftci-stuttgart"
          ? "mihribanCiftci"
        : slug === "maja-koebel-aink-luebeck"
          ? "majaKoebelAink"
        : slug === "lars-gienger-bretten"
          ? "larsGienger"
        : "alpstein";
  const t = await getTranslations({locale, namespace: `clinicProfiles.${profileKey}`});
  return pageMetadata({locale, path: `/network/${slug}`, title: t("metaTitle"),
    description: t("metaDescription"), image: clinic.images?.[0] || "/images/cellclinic-platform.png"});
}

export default async function ClinicPage({params}: {params: Promise<{locale: string; slug: string}>}) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  if (slug === "julia-napolitano-gil-esslingen") permanentRedirect(`/${locale}/network/julia-napolitano-gil-goeppingen`);
  const clinic = getClinic(slug);
  if (!clinic?.profileAvailable) notFound();
  if (slug === "alina-khmelyova-zuerich") return <KhmelyovaProfile clinic={clinic} locale={locale} />;
  if (slug === "ronja-loeber-handwerker-kassel") return <RonjaProfile clinic={clinic} locale={locale} />;
  if (slug === "youn-ju-lee-kassel") return <LeeProfile clinic={clinic} locale={locale} />;
  if (slug === "claudia-schmook-bad-soden") return <SchmookProfile clinic={clinic} locale={locale} />;
  if (slug === "ivan-goecze-mintraching") return <GoeczeProfile clinic={clinic} locale={locale} />;
  if (slug === "franziska-eisenbrandt-eggenstein-leopoldshafen") return <EisenbrandtProfile clinic={clinic} locale={locale} />;
  if (slug === "peter-degano-bendinat") return <DeganoProfile locale={locale} clinic={clinic} />;
  if (slug === "hopmann-maak-lemfoerde") return <MaakProfile locale={locale} clinic={clinic} />;
  if (slug === "dres-neumeyer-eschlkam") return <NeumeyerProfile locale={locale} clinic={clinic} />;
  if (slug === "reinhard-schmehl-ebersberg") return <SchmehlProfile locale={locale} clinic={clinic} />;
  if (slug === "elena-bucur-karlsruhe") return <BucurProfile locale={locale} clinic={clinic} />;
  if (slug === "marco-hartl-regensburg") return <MarcoHartlProfile locale={locale} clinic={clinic} />;
  if (slug === "marc-stracke-luebeck") return <MarcStrackeProfile locale={locale} clinic={clinic} />;
  if (slug === "julia-napolitano-gil-goeppingen") return <HolysamaProfile locale={locale} clinic={clinic} />;
  if (slug === "dunja-martin-sankt-julian") return <DunjaMartinProfile locale={locale} clinic={clinic} />;
  if (slug === "heidelinde-klein-appenzeller-land") return <HealthPointProfile locale={locale} clinic={clinic} />;
  const isMedivium = slug === "medivium-stuttgart";
  const isMonikaBrueck = slug === "monika-brueck-mallorca";
  const isNikiciuk = slug === "boguslaw-nikiciuk-neuruppin";
  const isMihriban = slug === "mihriban-ciftci-stuttgart";
  const isMaja = slug === "maja-koebel-aink-luebeck";
  const isLars = slug === "lars-gienger-bretten";
  const profileKey = isMedivium ? "medivium" : isMonikaBrueck ? "monikaBrueck" : isNikiciuk ? "nikiciuk" : isMihriban ? "mihribanCiftci" : isMaja ? "majaKoebelAink" : isLars ? "larsGienger" : "alpstein";
  const t = await getTranslations(`clinicProfiles.${profileKey}`);
  const assets = isMedivium ? {
    logo: "/clinics/medivium/logo.png",
    main: "/clinics/medivium/ha4a6318.jpg",
    portrait: "/clinics/medivium/enrico-thiele.webp",
    profile: "/clinics/medivium/enrico-thiele.webp",
    galleryThird: "/clinics/medivium/logo.png",
    context: "/clinics/medivium/ha4a6318.jpg"
  } : isMonikaBrueck ? {
    logo: "/clinics/monika-brueck/logo.svg",
    main: "/clinics/monika-brueck/hero.webp",
    portrait: "/clinics/monika-brueck/monika-brueck.jpeg",
    profile: "/clinics/monika-brueck/monika-brueck.jpeg",
    galleryThird: "/clinics/monika-brueck/practice.jpg",
    context: "/clinics/monika-brueck/practice.jpg"
  } : isNikiciuk ? {
    logo: "/clinics/nikiciuk/logo.png",
    main: "/clinics/nikiciuk/portrait.jpg",
    portrait: "/clinics/nikiciuk/cell-mitochondria.png",
    profile: "/clinics/nikiciuk/cell-receptors.png",
    galleryThird: "/clinics/nikiciuk/logo.png",
    context: "/clinics/nikiciuk/cell-transport.png"
  } : isMihriban ? {
    logo: "/clinics/mihriban-ciftci/logo.jpg",
    main: "/clinics/mihriban-ciftci/portrait.jpg",
    portrait: "/clinics/mihriban-ciftci/interior.jpg",
    profile: "/images/cellclinic-therapy.png",
    galleryThird: "/clinics/mihriban-ciftci/logo.jpg",
    context: "/clinics/mihriban-ciftci/interior.jpg"
  } : isMaja ? {
    logo: "/clinics/maja-koebel-aink/portrait-hd.png",
    main: "/clinics/maja-koebel-aink/portrait-hd.png",
    portrait: "/clinics/maja-koebel-aink/team-hd.png",
    profile: "/clinics/maja-koebel-aink/prgf-hd.png",
    galleryThird: "/images/cellclinic-therapy.png",
    context: "/clinics/maja-koebel-aink/team-hd.png"
  } : isLars ? {
    logo: "/clinics/lars-gienger/reception.jpeg",
    main: "/clinics/lars-gienger/lars-gienger.jpeg",
    portrait: "/clinics/lars-gienger/reception.jpeg",
    profile: "/clinics/lars-gienger/infusion-room.jpeg",
    galleryThird: "/clinics/lars-gienger/treatment-room.jpeg",
    context: "/clinics/lars-gienger/reception.jpeg"
  } : {
    logo: "/clinics/alpstein/logo.webp",
    main: "/clinics/alpstein/interior-1.webp",
    portrait: "/clinics/alpstein/recovery.webp",
    profile: "/clinics/alpstein/recovery.webp",
    galleryThird: "/clinics/alpstein/landscape.webp",
    context: "/clinics/alpstein/landscape.webp"
  };

  const areas = [Microscope, Stethoscope, RefreshCw, Activity].map((Icon, index) => ({
    Icon,
    title: t(`area${index + 1}Title`),
    body: t(`area${index + 1}Body`)
  }));
  const stages = [1, 2, 3, 4].map((index) => ({title: t(`stage${index}Title`), body: t(`stage${index}Body`)}));
  const facts = [1, 2, 3, 4].map((index) => t(`fact${index}`));
  const networkPartnerTitle = t("cellClinicsTitle").replace(/\s*×\s*Cell Clinics$/, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": isMedivium || isMihriban || isLars ? ["MedicalBusiness", "LocalBusiness"] : ["MedicalOrganization", "MedicalClinic"],
    "@id": `https://cell-clinics.com/${locale}/network/${slug}#clinic`,
    name: clinic.name,
    url: clinic.website,
    email: clinic.contactEmail,
    telephone: clinic.phone,
    image: `https://cell-clinics.com${assets.main}`,
    geo: {"@type": "GeoCoordinates", latitude: clinic.coordinates.lat, longitude: clinic.coordinates.lng},
    memberOf: {"@type": "Organization", "@id": ORGANIZATION_ID, name: "Cell Clinics", url: "https://cell-clinics.com"},
    address: {
      "@type": "PostalAddress",
      streetAddress: isMedivium ? "Kirchheimer Straße 42" : isMonikaBrueck ? "Camí dels Reis 308, Edificio 3A Norte" : isNikiciuk ? "An der Seepromenade 24" : isMihriban ? "Obere Waiblinger Straße 107 a" : isMaja ? "Hansestraße 43 A" : isLars ? "Bahnhofstraße 24" : "Dorfplatz 5",
      postalCode: isMedivium ? "70619" : isMonikaBrueck ? "07011" : isNikiciuk ? "16816" : isMihriban ? "70374" : isMaja ? "23558" : isLars ? "75015" : "9056",
      addressLocality: isMedivium || isMihriban ? "Stuttgart" : isMonikaBrueck ? "Palma" : isNikiciuk ? "Neuruppin" : isMaja ? "Lübeck" : isLars ? "Bretten" : "Gais",
      addressRegion: isMedivium || isMihriban || isLars ? "Baden-Württemberg" : isMonikaBrueck ? "Baleares" : isNikiciuk ? "Brandenburg" : isMaja ? "Schleswig-Holstein" : "Appenzell Ausserrhoden",
      addressCountry: isMedivium || isNikiciuk || isMihriban || isMaja || isLars ? "DE" : isMonikaBrueck ? "ES" : "CH"
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: serializeJsonLd(jsonLd)}} />

      <section className="alpstein-hero section-soft">
        <div className="container">
          <div className="alpstein-hero-grid">
            <div className="alpstein-hero-copy">
              <ClinicProfileLabel clinic={clinic} locale={locale} />
              {!isMaja && !isLars && <Image className={`alpstein-logo${isMedivium ? " medivium-logo" : ""}${isMonikaBrueck ? " monika-logo" : ""}${isNikiciuk ? " nikiciuk-logo" : ""}${isMihriban ? " mihriban-logo" : ""}`} src={assets.logo} alt={`${clinic.name} Logo`} width={500} height={220} sizes="(max-width: 767px) 150px, 230px" priority />}
              <h1 className="display">{clinic.name}</h1>
              <p className="clinic-profile-location">{t("location")}</p>
              <p className="lead">{t("heroBody")}</p>
              <div className="button-row">
                {clinic.website && <a className="button button-primary button-lg" href={clinic.website} target="_blank" rel="noreferrer">{t("visitWebsite")}<ArrowUpRight size={16} /></a>}
                {(clinic.contactEmail || clinic.phone) && <a className="button button-secondary button-lg" href={clinic.contactEmail ? `mailto:${clinic.contactEmail}` : `tel:${clinic.phone?.replaceAll(" ", "")}`}>{t("contact")}</a>}
              </div>
            </div>
            <div className="alpstein-hero-gallery">
              <Image className={`alpstein-gallery-main${isNikiciuk ? " nikiciuk-main-portrait" : ""}${isMihriban ? " mihriban-main-portrait" : ""}${isMaja ? " maja-main-portrait" : ""}${isLars ? " lars-main-portrait" : ""}`} src={assets.main} alt={t("mainImageAlt")} width={1200} height={1100} sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) 50vw, 600px" priority fetchPriority="high" />
              <Image className={isMedivium ? "medivium-portrait" : isNikiciuk ? "nikiciuk-cell-art" : ""} src={assets.portrait} alt={t("portraitAlt")} width={800} height={600} sizes="(max-width: 767px) 50vw, 400px" priority={isMedivium} />
              <Image className={isMedivium ? "medivium-gallery-logo" : isNikiciuk ? "nikiciuk-gallery-logo" : isMihriban ? "mihriban-gallery-logo" : isMaja ? "maja-cell-art" : ""} src={assets.galleryThird} alt={isMedivium || isNikiciuk || isMihriban ? `${clinic.name} Logo` : t("contextImageAlt")} width={800} height={600} sizes="(max-width: 767px) 50vw, 400px" />
            </div>
          </div>
          <div className="clinic-fact-strip" aria-label={t("factsLabel")}>
            {facts.map((fact, index) => <div key={fact}><span>{String(index + 1).padStart(2, "0")}</span><strong>{fact}</strong></div>)}
          </div>
        </div>
      </section>

      <section className="section clinic-profile-story" id="clinical-profile">
        <div className="container clinic-profile-split">
          <div className="clinic-profile-image-wrap">
            <Image className={isMedivium ? "medivium-profile-portrait" : isNikiciuk ? "nikiciuk-profile-art" : isMihriban ? "mihriban-profile-art" : ""} src={assets.profile} alt={isNikiciuk || isMihriban ? t("profileImageAlt") : t("portraitAlt")} width={1000} height={900} sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1248px) 55vw, 650px" />
            <span>{t("profileLabel")}</span>
          </div>
          <div className="clinic-profile-copy">
            <span className="eyebrow">{t("profileLabel")}</span>
            <h2 className="section-title">{t("profileTitle")}</h2>
            <p className="lead">{t("profileBody")}</p>
          </div>
        </div>
      </section>

      {isLars && <PartnerTestimonials profileSlug={slug} />}

      <section className="clinic-network-context">
        <div className="container clinic-network-context-card">
          <span className="eyebrow">{t("cellClinicsLabel")}</span>
          <h2 className="section-title">{networkPartnerTitle}</h2>
          <p className="lead">{t("cellClinicsBody")}</p>
        </div>
      </section>

      <section className="section section-alt clinic-areas-section">
        <div className="container">
          <div className="clinic-section-heading">
            <div><span className="eyebrow">{t("areasLabel")}</span><h2 className="section-title">{t("areasTitle")}</h2></div>
            <p>{t("profileBody")}</p>
          </div>
          <div className="clinic-area-grid">
            {areas.map(({Icon, title, body}, index) => (
              <article className="clinic-area-card" key={title}>
                <div className="clinic-area-top"><Icon size={21} /><span>{String(index + 1).padStart(2, "0")}</span></div>
                <h3>{title}</h3><p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section clinic-approach-section">
        <div className="container">
          <div className="clinic-section-heading">
            <div><span className="eyebrow">{t("approachLabel")}</span><h2 className="section-title">{t("approachTitle")}</h2></div>
            <p>{t("approachBody")}</p>
          </div>
          <div className="clinic-stage-flow">
            {stages.map((stage, index) => (
              <article key={stage.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{stage.title}</h3><p>{stage.body}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft clinic-context-section">
        <div className="container clinic-context-grid">
          <div className="clinic-context-copy">
            <span className="eyebrow">{t("leadershipLabel")}</span>
            <h2 className="section-title">{t("leadershipTitle")}</h2>
            <p>{t("leadershipBody")}</p>
          </div>
          <Image className={isNikiciuk ? "nikiciuk-context-art" : ""} src={assets.context} alt={t("contextImageAlt")} width={900} height={900} sizes="(max-width: 767px) calc(100vw - 32px), 500px" />
          <div className="clinic-setting-card">
            <span className="eyebrow">{t("settingLabel")}</span>
            <h2>{t("settingTitle")}</h2>
            <p>{t("settingBody")}</p>
          </div>
        </div>
      </section>

      {(clinic.address || clinic.phone || clinic.contactEmail || clinic.website) && <section className="section clinic-profile-contact">
        <div className="container clinic-profile-contact-card">
          <div>
            <span className="eyebrow">{t("contactLabel")}</span>
            <h2 className="section-title">{t("contactTitle")}</h2>
            <p>{t("contactBody")}</p>
          </div>
          <address>
            <strong>{clinic.name}</strong>
            {clinic.address && <span>{clinic.address}</span>}
            {clinic.phone && <a className="button button-secondary" href={`tel:${clinic.phone.replaceAll(" ", "")}`}>{clinic.phone}</a>}
            {clinic.contactEmail && <a className="button button-secondary" href={`mailto:${clinic.contactEmail}`}>{clinic.contactEmail}</a>}
            {clinic.website && <a className="button button-primary" href={clinic.website} target="_blank" rel="noreferrer">{t("visitWebsite")}<ArrowUpRight size={16} /></a>}
          </address>
          <small>{t("sourceNote")}</small>
        </div>
      </section>}
    </>
  );
}
