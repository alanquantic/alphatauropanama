import { useEffect, useState } from "react";
import "./mirrored.css";

const asset = (path) =>
  `/public_clean/alphatauropanama/alphatauropanama.com/${path}`;

const locales = {
  es: {
    topAddress: "Edificio Almacenadora Mercantil, Ojo de Agua, Panama",
    contactCta: "Contacto",
    heroTag: "Alpha Tauro",
    heroTitle: "Alpha Integrated Center Global Logistics Services",
    heroLead:
      "Plataforma logistica con presencia aduanera, operacion 7x24 y una infraestructura pensada para carga sensible, procesos regulados y conectividad multimodal.",
    offersLead:
      "ALPHA ofrece a sus clientes una plataforma integral de servicios logisticos que combina la siguiente infraestructura en un solo centro operativo de 50 hectareas ubicado en Colon:",
    integratedTag: "Servicios integrados",
    integratedTitle: "Operaciones logisticas integradas",
    serviceIntro: [
      {
        icon: asset("wp-content/uploads/2024/06/customs.png"),
        title: "Customs On Site",
        text: "Representacion aduanera con oficina dentro del almacen logistico y coordinacion en sitio para procesos MIDA y APA.",
      },
      {
        icon: asset("wp-content/uploads/2024/06/aduanero.png"),
        title: "Aduanero Logistics Warehouse (DAL)",
        text: "Infraestructura AAA para productos y procesos que requieren cumplimiento GMP en pharma, alimentos y tecnologia.",
      },
      {
        icon: asset("wp-content/uploads/2024/06/terminal.png"),
        title: "Terminal / Contenedores CCT",
        text: "El almacen aduanero y Colon Container Terminal operan dentro de la misma concesion, a solo 500 metros.",
      },
      {
        icon: asset("wp-content/uploads/2024/06/maritime.png"),
        title: "Integrated Maritime Services",
        text: "Socios maritimos activos integran el servicio puerta a puerta dentro de un paquete logistico mas compacto.",
      },
    ],
    servicesProvidedTag: "Servicios ofrecidos",
    servicesProvidedTitle: "Servicios provided",
    servicesProvidedList: [
      "Servicio de almacenaje con cargo fiscal",
      "Servicio de etiquetado",
      "Cross dock",
      "Agenciamiento aduanal",
      "Manejo de carga sobredimensionada",
      "Servicio BAS",
      "Reexportacion",
      "Transporte y distribucion de carga",
      "Consolidacion y desconsolidacion",
    ],
    benefitsLeadLeft:
      "La terminal y el almacen se encuentran a 500 metros. El traslado de contenedores entre ambos se realiza con equipo propio.",
    benefitsLeadRight:
      "Un mini gate exclusivo conecta patio y almacen para mantener la operacion 7x24 con menor friccion.",
    benefitCards: [
      {
        eyebrow: "Operacion conectada",
        title: "Cost Effectiveness",
        points: [
          "Menor costo de transporte entre terminal y almacen.",
          "Cero costo de entrada y salida en DMC.",
          "Menor exposicion a costos por demurrage.",
          "Polizas mas economicas por mayores estandares de seguridad.",
        ],
      },
      {
        eyebrow: "Flujo 7x24",
        title: "Reduction Of Execution Times",
        points: [
          "Transiciones mas cortas entre terminal y DAL con equipo propio.",
          "Transporte continuo 7x24 hacia el almacen.",
          "Cross dock acelerado para reexportacion terrestre, maritima y aerea.",
          "Acceso 24 horas para solicitudes urgentes.",
        ],
      },
      {
        eyebrow: "Mercancia sensible",
        title: "Reduction Of Handling Risks",
        points: [
          "La calidad del material sensible se preserva mejor durante la transferencia.",
          "Mini gate dedicado entre terminal y almacen.",
          "Rampas sobredimensionadas y niveladores en todas las puertas.",
        ],
      },
      {
        eyebrow: "Marco aduanero",
        title: "Customs Benefits",
        points: [
          "Reduccion de tramites en SIGA.",
          "Enclosure habilitado con DUCA para CA terrestre.",
          "Recinto dual nacional y fiscal.",
          "Se preserva el origen de la mercancia.",
        ],
      },
    ],
    securityTag: "Beneficios",
    securityTitle:
      "El personal de seguridad esta entrenado en la gestion de procedimientos ISPS y BASC.",
    securityChecks: [
      "Todo el personal cuenta con equipo de proteccion personal.",
      "DAL dispone de cuarto de bombas y reserva de agua de 160,000 galones para prevencion de incendios.",
    ],
    securityChecks2: [
      "Detectores laser de humo, rampas sobredimensionadas, cerca perimetral 360° y control de acceso magnetico.",
      "Monitoreo 7x24 desde el centro de vigilancia de CCT.",
    ],
    warehouse: "El almacén CLP se encuentra a 500 metros del muelle",
    galleryTag: "Fotografías del interior de nuestra bodega",
    galleryTitle: "Imagen industrial, precisa y sobria",
    firePreventionSystem: "CLP ha instalado su propio sistema de prevención de incendios que cumple con la NFPA",
    firePreventionSystem2: "regulaciones y una reserva de agua de 160,000 galones.",
    contactTag: "Contáctanos",
    contactTitle: "Póngase en contacto con nosotros",
    contactBody:
      "Estamos listos para revisar almacenamiento aduanero, cross dock, reexportacion, etiquetado y manejo especializado de carga.",
    form: {
      name: "Nombre",
      firstName: "Nombre",
      lastName: "Apellido",
      email: "Email",
      message: "Mensaje",
      messagePlaceholder: "Describe tu operacion o requerimiento.",
      send: "Enviar",
    },
    cards: [
      {
        title: "Ubicacion estrategica",
        text: "Edificio Almacenadora Mercantil, Ojo de Agua, Via Transistmica, Distrito de San Miguelito, Panama.",
      },
      {
        title: "Atencion directa",
        text: "+507 6573 1676",
      },
      {
        title: "Correo corporativo",
        text: "director@alpha-tauro.com",
      },
    ],
    footerCopy: "Copyright © 2026 Alpha Tauro Panama. All rights reserved.",
  },
  en: {
    topAddress: "Edificio Almacenadora Mercantil, Ojo de Agua, Panama",
    contactCta: "Contact",
    heroTag: "Alpha Tauro",
    heroTitle: "Alpha Integrated Center Global Logistics Services",
    heroLead:
      "Logistics platform with customs presence, 7x24 operations and infrastructure designed for sensitive cargo, regulated processes and multimodal connectivity.",
    offersLead:
      "ALPHA offers its clients a comprehensive logistics services platform that combines the following infrastructure in a single 50 hectare operational center located in Colon:",
    integratedTag: "Integrated services",
    integratedTitle: "Integrated logistics operations",
    serviceIntro: [
      {
        icon: asset("wp-content/uploads/2024/06/customs.png"),
        title: "Customs On Site",
        text: "Customs representation with office inside the logistics warehouse and on-site coordination for MIDA and APA processes.",
      },
      {
        icon: asset("wp-content/uploads/2024/06/aduanero.png"),
        title: "Aduanero Logistics Warehouse (DAL)",
        text: "AAA infrastructure for products and processes requiring GMP-compliant control across pharma, food and technology.",
      },
      {
        icon: asset("wp-content/uploads/2024/06/terminal.png"),
        title: "Terminal / Contenedores CCT",
        text: "The customs warehouse and Colon Container Terminal operate within the same concession, only 500 meters apart.",
      },
      {
        icon: asset("wp-content/uploads/2024/06/maritime.png"),
        title: "Integrated Maritime Services",
        text: "Active maritime partners extend the package into a tighter door-to-door logistics operation.",
      },
    ],
    servicesProvidedTag: "Services offered",
    servicesProvidedTitle: "Services provided",
    servicesProvidedList: [
      "Tax charge storage service",
      "Labeling service",
      "Cross dock service",
      "Customs brokerage services",
      "Oversized cargo handling service",
      "BAS service",
      "Re-export services",
      "Transportation and cargo distribution service",
      "Cargo consolidation and deconsolidation service",
    ],
    benefitsLeadLeft:
      "The terminal and warehouse are 500 meters apart. Transfer of containers between both points is handled with dedicated equipment.",
    benefitsLeadRight:
      "An exclusive mini gate connects patio and warehouse to maintain 7x24 operations with lower friction.",
    benefitCards: [
      {
        eyebrow: "Connected operation",
        title: "Cost Effectiveness",
        points: [
          "Lower transport cost between terminal and warehouse.",
          "Zero entry and exit cost at DMC.",
          "Reduced exposure to demurrage costs.",
          "More economical insurance due to stronger safety standards.",
        ],
      },
      {
        eyebrow: "7x24 flow",
        title: "Reduction Of Execution Times",
        points: [
          "Shorter transitions from terminal to DAL with own equipment.",
          "Continuous 7x24 transportation to the warehouse.",
          "Faster cross-dock operation for land, sea and air re-export.",
          "24-hour access for urgent requests.",
        ],
      },
      {
        eyebrow: "Sensitive cargo",
        title: "Reduction Of Handling Risks",
        points: [
          "Sensitive material quality is preserved during transfer.",
          "Dedicated mini gate between terminal and warehouse.",
          "Oversized ramps and levelers on every door.",
        ],
      },
      {
        eyebrow: "Customs framework",
        title: "Customs Benefits",
        points: [
          "Reduction of procedures in SIGA.",
          "Enclosure enabled with DUCA for CA terrestrial cargo.",
          "Dual national and bonded enclosure.",
          "Origin traceability is preserved.",
        ],
      },
    ],
    securityTag: "Benefits",
    securityTitle:
      "Security personnel are trained in the management of ISPS and BASC procedures.",
    securityChecks: [
      "All staff have personal protective equipment.",
      "DAL has its own pump room and 160,000 gallon water reserve for fire prevention.",
    ],
    securityChecks2: [
      "Laser smoke detectors, oversized ramps, 360° fence and controlled magnetic-card access.",
      "7x24 monitoring is maintained from the CCT surveillance center.",
    ],
    warehouse: "The Clp warehouse IS LOCATED 500 METERS FROM THE DOCK",
    galleryTag: "Photographs of the Interior of our winery",
    galleryTitle: "Industrial, precise and sober image",
    firePreventionSystem: "CL PHAS INSTALLED AN OWN FIRE PREVENTION SYSTEM WHICH COMPLIES WITH NFPA",
    firePreventionSystem2: "REGULATIONS AND 160,000 GALLONS WATER RESERVE",
    contactTag: "Contact us",
    contactTitle: "Get in Touch With Us",
    contactBody:
      "We are ready to review customs storage, cross dock, re-export, labeling and specialized cargo handling requirements.",
    form: {
      name: "Name",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      message: "Message",
      messagePlaceholder: "Describe your operation or request.",
      send: "Send",
    },
    cards: [
      {
        title: "Strategic location",
        text: "Edificio Almacenadora Mercantil, Ojo de Agua, Via Transistmica, Distrito de San Miguelito, Panama.",
      },
      {
        title: "Direct attention",
        text: "+507 6573 1676",
      },
      {
        title: "Corporate email",
        text: "director@alpha-tauro.com",
      },
    ],
    footerCopy: "Copyright © 2026 Alpha Tauro Panama. All rights reserved.",
  },
};

const galleryImages = [
  asset("wp-content/uploads/2024/05/3.jpg"),
  asset("wp-content/uploads/2024/05/11.jpg"),
  asset("wp-content/uploads/2024/05/12.jpg"),
  asset("wp-content/uploads/2024/05/13.jpg"),
  asset("wp-content/uploads/2024/05/14.jpg"),
  asset("wp-content/uploads/2024/05/5.jpg"),
  asset("wp-content/uploads/2024/05/16.jpg"),
  asset("wp-content/uploads/2024/05/17.jpg"),
];

const galleryPreventionSystem = [
  asset("wp-content/uploads/2024/05/18.jpg"),
  asset("wp-content/uploads/2024/05/19.jpg"),
  asset("wp-content/uploads/2024/05/22.jpg"),
  asset("wp-content/uploads/2024/05/20.jpg"),
  asset("wp-content/uploads/2024/05/21.jpg"),
  asset("wp-content/uploads/2024/05/23.jpg"),
];

const flagMap = {
  es: asset("wp-content/uploads/2024/05/es_MX.png"),
  en: asset("wp-content/uploads/2024/05/en_US.png"),
};

const contactFormCopy = {
  tag: "Contact Us",
  title: "Get in Touch With Us",
  name: "Name",
  firstName: "First Name",
  lastName: "Last Name",
  email: "Email",
  message: "Message",
  send: "SEND",
  recaptcha: "No soy un robot",
};

const contactMethods = [
  {
    icon: "phone",
    title: "Our Phone",
    text: "+507 6573 1676",
    href: "tel:+50765731676",
  },
  {
    icon: "email",
    title: "Our Email",
    text: "director@alpha-tauro.com",
    href: "mailto:director@alpha-tauro.com",
  },
];

const footerCards = [
  {
    icon: "map",
    text: "Edificio Almacenadora Mercantil, Ojo de Agua, Via Transistmica Distrito de San Miguelito Corregimiento, Panama",
  },
  {
    icon: "phone",
    text: "+507 6573 1676",
  },
  {
    icon: "email",
    text: "director@alpha-tauro.com",
  },
];

function ContactIcon({ name }) {
  const paths = {
    map: (
      <>
        <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export default function MirroredPage() {
  const [locale, setLocale] = useState("en");
  const copy = locales[locale];

  useEffect(() => {
    const previousClassName = document.body.className;
    document.body.className = "alphatauro-body";
    return () => {
      document.body.className = previousClassName;
    };
  }, []);

  return (
    <main className="alphatauro-page">
      <div className="alphatauro-noise" aria-hidden="true" />

      <header className="topbar">
        <div className="topbar__meta">
          <span>{copy.topAddress}</span>
          <span>director@alpha-tauro.com</span>
        </div>
        <a
          className="topbar__social"
          href="https://www.linkedin.com"
          aria-label="LinkedIn"
        >
          in
        </a>
      </header>

      <nav className="navbar">
        <img
          className="navbar__logo"
          src={asset("wp-content/uploads/2024/05/4.png")}
          alt="Alpha Tauro Panama"
        />

        <div className="navbar__actions">
          <a className="pill-button" href="#contacto">
            {copy.contactCta}
          </a>
          <div className="language-switcher" aria-label="Selector de idioma">
            {["es", "en"].map((key) => (
              <button
                key={key}
                type="button"
                className={`language-switcher__flag${locale === key ? " is-active" : ""}`}
                onClick={() => setLocale(key)}
                aria-pressed={locale === key}
              >
                <img
                  src={flagMap[key]}
                  alt={key === "es" ? "Español" : "English"}
                />
              </button>
            ))}
          </div>
        </div>
      </nav>

      <section className="hero section-shell">
        <div className="hero__copy">
          <p className="section-tag">{copy.heroTag}</p>
          <h1>{copy.heroTitle}</h1>
        </div>

        <div className="hero__visual">
          <div className="hero__glow" aria-hidden="true" />

          <img
            className="hero__container hero__container--front"
            src={asset(
              "wp-content/uploads/2024/08/CONTENEDOR-ALPHA-TAURO-PANAMA.png",
            )}
            alt="Contenedores Alpha Tauro Panama"
          />
        </div>
      </section>

      <section className="services section-shell Offers-Alpha-contenedor">
        <div className="Offers-Alpha">
          <img
            src={asset(
              "wp-content/uploads/2024/08/CONTENEDOR-ALPHA-TAURO-PANAMA-12.png",
            )}
            alt=""
          />
        </div>

        <div className="services__grid">
          <p className="hero__lead">{copy.offersLead}</p>
          {copy.serviceIntro.map((item) => (
            <article className="service-card" key={item.title}>
              <img src={item.icon} alt="" aria-hidden="true" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="provided">
        <div className="section-shell provided-info">
          <div className="provided__copy">
            <p className="section-tag services-tag">
              {copy.servicesProvidedTag}
            </p>
            <h2>{copy.servicesProvidedTitle}</h2>
            <ul className="provided__list">
              {copy.servicesProvidedList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="provided__visual">
            <img
              className="provided__logo"
              src={asset("wp-content/uploads/2024/08/1.png")}
              alt="Alpha Tauro Panama"
            />
            <div className="provided__icons">
              <img
                src={asset("wp-content/uploads/2024/06/terminal.png")}
                alt=""
                aria-hidden="true"
              />
              <img
                src={asset("wp-content/uploads/2024/06/aduanero.png")}
                alt=""
                aria-hidden="true"
              />
              <img
                src={asset("wp-content/uploads/2024/06/maritime.png")}
                alt=""
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="benefits section-shell">
        <p className="benefit-card__eyebrow">{copy.securityTag}</p>
        <div className="benefits__intro">
          <p>{copy.benefitsLeadLeft}</p>
          <p>{copy.benefitsLeadRight}</p>
        </div>

        <div className="benefits__grid">
          {copy.benefitCards.map((card) => (
            <article className="benefit-card" key={card.title}>
              <h3>{card.title}</h3>
              <ul>
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="security section-shell">
        <div className="section-heading security-header">
          <p className="section-tag">{copy.securityTag}</p>
          <h2>{copy.securityTitle}</h2>
        </div>

        <div className="security__layout">
          <div className="security__checks">
            {copy.securityChecks.map((item) => (
              <div className="check-card" key={item}>
                <span className="check-card__icon">✓</span>
                <p>{item}</p>
              </div>
            ))}
          </div>

          <div className="security__video">
            <video
              controls
              preload="metadata"
              poster={asset("wp-content/uploads/2024/05/vista.jpg")}
            >
              <source
                src={asset("wp-content/uploads/2024/08/ALPHA-TAURO-PANAMA.mp4")}
                type="video/mp4"
              />
            </video>
          </div>

          <div className="security__checks">
            {copy.securityChecks2.map((item) => (
              <div className="check-card" key={item}>
                <span className="check-card__icon">✓</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="warehouse section-shell">
        <div className="section-heading">
          <p className="section-tag">{copy.warehouse}</p>
        </div>
        <div className="warehouse-img"></div>
      </section>

      <section className="gallery section-shell">
        <div className="section-heading">
          <p className="section-tag">{copy.galleryTag}</p>
        </div>

        <div className="gallery__grid gallery__grid--dense">
          {galleryImages.map((image) => (
            <figure className="gallery__item" key={image}>
              <img src={image} alt="Infraestructura Alpha Tauro Panama" />
            </figure>
          ))}
        </div>
      </section>

      <section className="firesystem section-shell">
        <div>
          <p className="section-tag">{copy.firePreventionSystem}</p>
          <p className="section-tag">{copy.firePreventionSystem2}</p>
        </div>

        <div className="gallery__grid fire__grid--dense">
          {galleryPreventionSystem.map((image) => (
            <figure className="gallery__item" key={image}>
              <img src={image} alt="Infraestructura Alpha Tauro Panama" />
            </figure>
          ))}
        </div>
      </section>

      <section className="contact section-shell" id="contacto">
        <div className="contact__panel contact__panel--info">
          <div className="contact__panel-inner contact__panel-inner--info">
            <p className="section-tag">{contactFormCopy.tag}</p>
            <h2>{contactFormCopy.title}</h2>
            <div className="contact__divider" aria-hidden="true" />

            <div className="contact__methods">
              {contactMethods.map((item) => (
                <article className="contact-method" key={item.title}>
                  <a
                    className="contact-method__icon"
                    href={item.href}
                    aria-label={item.title}
                  >
                    <ContactIcon name={item.icon} />
                  </a>
                  <div>
                    <h3>
                      <a href={item.href}>{item.title}</a>
                    </h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="contact__panel contact__panel--form">
          <div className="background-overlay"></div>
          <div className="contact__panel-inner contact__panel-inner--form">
            <form
              className="contact-form"
              method="post"
              onSubmit={(event) => event.preventDefault()}
            >
              <fieldset className="contact-form__field">
                <legend className="contact-form__label">
                  {contactFormCopy.name}{" "}
                  <span className="contact-form__required">*</span>
                </legend>
                <div className="contact-form__split">
                  <input
                    type="text"
                    name="firstName"
                    placeholder={contactFormCopy.firstName}
                    aria-label={contactFormCopy.firstName}
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder={contactFormCopy.lastName}
                    aria-label={contactFormCopy.lastName}
                    required
                  />
                </div>
              </fieldset>

              <label className="contact-form__field">
                <span className="contact-form__label">
                  {contactFormCopy.email}{" "}
                  <span className="contact-form__required">*</span>
                </span>
                <input
                  type="email"
                  name="email"
                  spellCheck="false"
                  required
                />
              </label>

              <label className="contact-form__field">
                <span className="contact-form__label">
                  {contactFormCopy.message}
                </span>
                <textarea rows="5" name="message" />
              </label>

              <button type="submit" className="contact-form__submit">
                {contactFormCopy.send}
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <img
          className="footer__logo"
          src={asset("wp-content/uploads/2024/05/4.png")}
          alt="Alpha Tauro Panama"
        />

        <div className="footer__cards">
          {footerCards.map((card) => (
            <article className="footer-card" key={`${card.icon}-${card.text}`}>
              <span className="footer-card__icon" aria-hidden="true">
                <ContactIcon name={card.icon} />
              </span>
              <p>{card.text}</p>
            </article>
          ))}
        </div>

        <p className="footer__copyright">
          Copyright © 2022 CEOSNM. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
