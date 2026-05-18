import React from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  Stethoscope,
  Star,
  MessageCircle,
} from "lucide-react";
import { doctorConfig } from "./doctorConfig";

export default function App() {
  const colors = doctorConfig.colors;

  const whatsappNumber = doctorConfig.whatsapp || doctorConfig.phone;
  const cleanWhatsappNumber = whatsappNumber.replace(/\D/g, "");
  const whatsappMessage = encodeURIComponent(
    `Hola, me gustaría agendar una consulta con ${doctorConfig.name}.`
  );

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: colors.background,
        color: colors.text,
      }}
    >
      <style>
        {`
          * {
            box-sizing: border-box;
          }

          html {
            scroll-behavior: smooth;
          }

          body {
            margin: 0;
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding-left: 40px;
            padding-right: 40px;
          }

          .header {
            background: ${colors.white};
            border-bottom: 1px solid ${colors.border};
            padding: 18px 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: sticky;
            top: 0;
            z-index: 10;
          }

          .logo-wrapper {
            display: flex;
            align-items: center;
            gap: 14px;
          }

          .primary-button {
            background: ${colors.primary};
            color: ${colors.white};
            border: none;
            padding: 14px 20px;
            border-radius: 10px;
            cursor: pointer;
            font-size: 15px;
            font-weight: 600;
          }

          .primary-button:hover {
            background: ${colors.primaryDark};
          }

          .secondary-button {
            background: ${colors.white};
            color: ${colors.text};
            border: 1px solid ${colors.border};
            padding: 14px 20px;
            border-radius: 10px;
            cursor: pointer;
            font-size: 15px;
            font-weight: 600;
          }

          .hero {
            padding-top: 80px;
            padding-bottom: 80px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
            align-items: center;
          }

          .hero-title {
            font-size: 52px;
            line-height: 1.1;
            margin-bottom: 20px;
          }

          .hero-text {
            color: ${colors.textSoft};
            font-size: 18px;
            line-height: 1.7;
          }

          .hero-actions {
            margin-top: 30px;
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
          }

          .hero-info {
            margin-top: 30px;
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
            color: ${colors.textLight};
          }

          .hero-card {
            background: linear-gradient(to bottom right, ${colors.primaryLight}, ${colors.white});
            border-radius: 30px;
            padding: 40px;
            min-height: 500px;
            display: flex;
            align-items: end;
          }

          .hero-card-inner {
            background: ${colors.white};
            padding: 30px;
            border-radius: 20px;
            width: 100%;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            text-align: center;
          }

          .section {
            padding: 80px 0;
          }

          .section-white {
            background: ${colors.white};
          }

          .section-label {
            color: ${colors.primary};
            font-weight: bold;
          }

          .section-title {
            font-size: 40px;
            margin-bottom: 50px;
          }

          .grid-3 {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 24px;
          }

          .grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }

          .card {
            border: 1px solid ${colors.border};
            border-radius: 20px;
            padding: 30px;
            background: ${colors.white};
          }

          .soft-card {
            background: ${colors.white};
            border-radius: 24px;
            padding: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          }

          .agenda-box {
            border: 2px dashed ${colors.border};
            border-radius: 20px;
            padding: 24px;
            text-align: center;
          }

          .cal-iframe {
            width: 100%;
            min-height: 650px;
            border: none;
            border-radius: 18px;
          }

          .contact-list {
            margin-top: 30px;
            display: flex;
            flex-direction: column;
            gap: 20px;
            color: ${colors.textSoft};
          }

          .form {
            display: flex;
            flex-direction: column;
            gap: 20px;
          }

          .form input,
          .form textarea {
            padding: 14px;
            border-radius: 10px;
            border: 1px solid ${colors.border};
            font-size: 15px;
            width: 100%;
          }

          .whatsapp-float {
            position: fixed;
            right: 22px;
            bottom: 22px;
            width: 58px;
            height: 58px;
            border-radius: 999px;
            background: ${colors.whatsapp};
            color: ${colors.white};
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 12px 30px rgba(34,197,94,0.35);
            z-index: 50;
            text-decoration: none;
          }

          .whatsapp-label {
            position: fixed;
            right: 90px;
            bottom: 31px;
            background: ${colors.white};
            color: ${colors.text};
            padding: 10px 14px;
            border-radius: 999px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.12);
            font-size: 14px;
            font-weight: 600;
            z-index: 50;
          }

          @media (max-width: 768px) {
            .container {
              padding-left: 20px;
              padding-right: 20px;
            }

            .header {
              padding: 14px 20px;
              gap: 14px;
              align-items: flex-start;
            }

            .header .primary-button {
              padding: 10px 12px;
              font-size: 13px;
              white-space: nowrap;
            }

            .logo-wrapper h2 {
              font-size: 18px;
            }

            .logo-wrapper p {
              font-size: 13px;
            }

            .hero {
              padding-top: 48px;
              padding-bottom: 56px;
              grid-template-columns: 1fr;
            }

            .hero-title {
              font-size: 38px;
            }

            .hero-text {
              font-size: 16px;
            }

            .hero-actions {
              flex-direction: column;
            }

            .hero-actions a,
            .hero-actions button {
              width: 100%;
            }

            .hero-info {
              flex-direction: column;
              gap: 12px;
            }

            .hero-card {
              min-height: auto;
              padding: 24px;
            }

            .section {
              padding: 56px 0;
            }

            .section-title {
              font-size: 32px;
              margin-bottom: 32px;
            }

            .grid-2 {
              grid-template-columns: 1fr;
            }

            .soft-card {
              padding: 22px;
            }

            .agenda-box {
              padding: 18px;
            }

            .cal-iframe {
              min-height: 680px;
            }

            .whatsapp-label {
              display: none;
            }

            .whatsapp-float {
              right: 18px;
              bottom: 18px;
            }
          }
        `}
      </style>

      {/* HEADER */}
      <header className="header">
        <div className="logo-wrapper">
          {doctorConfig.logo.type === "image" ? (
            <img
              src={doctorConfig.logo.imageUrl}
              alt={doctorConfig.logo.alt}
              style={{
                maxHeight: "54px",
                maxWidth: "220px",
                objectFit: "contain",
              }}
            />
          ) : (
            <div>
              <h2 style={{ margin: 0 }}>{doctorConfig.logo.text}</h2>
              <p style={{ margin: 0, color: colors.textLight }}>
                {doctorConfig.specialty}
              </p>
            </div>
          )}
        </div>

        <a href="#agenda">
          <button className="primary-button">Agendar consulta</button>
        </a>
      </header>

      {/* HERO */}
      <main className="container hero">
        <div>
          <div
            style={{
              background: colors.primaryLight,
              color: colors.primaryDark,
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 16px",
              borderRadius: "999px",
              marginBottom: "20px",
              fontWeight: 600,
            }}
          >
            <Calendar size={16} />
            Agenda en línea disponible
          </div>

          <h1 className="hero-title">
            Atención médica profesional y personalizada
          </h1>

          <p className="hero-text">{doctorConfig.about}</p>

          <div className="hero-actions">
            <a href="#agenda">
              <button className="primary-button">Agendar consulta</button>
            </a>

            <a href="#servicios">
              <button className="secondary-button">Ver servicios</button>
            </a>
          </div>

          <div className="hero-info">
            <div style={{ display: "flex", gap: "8px" }}>
              <Clock size={18} />
              {doctorConfig.schedule}
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <MapPin size={18} />
              {doctorConfig.city}
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <Phone size={18} />
              {doctorConfig.phone}
            </div>
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-card-inner">
            <p style={{ color: colors.primary, fontWeight: "bold" }}>
              Doctor certificado
            </p>

            <h2>{doctorConfig.name}</h2>

            <p style={{ color: colors.textLight }}>
              Cédula profesional: {doctorConfig.license}
            </p>

            {doctorConfig.logo.type === "image" ? (
              <img
                src={doctorConfig.logo.imageUrl}
                alt={doctorConfig.logo.alt}
                style={{
                  marginTop: "20px",
                  maxHeight: "120px",
                  maxWidth: "260px",
                  objectFit: "contain",
                }}
              />
            ) : (
              <p style={{ color: colors.textLight }}>
                Aquí puede ir la fotografía profesional del doctor.
              </p>
            )}
          </div>
        </div>
      </main>

      {/* SERVICES */}
      <section id="servicios" className="section section-white">
        <div className="container">
          <p className="section-label">Servicios</p>

          <h2 className="section-title">Atención médica especializada</h2>

          <div className="grid-3">
            {doctorConfig.services.map((service) => (
              <div key={service.title} className="card">
                <div
                  style={{
                    background: colors.primaryLight,
                    width: "60px",
                    height: "60px",
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                  }}
                >
                  <Stethoscope color={colors.primary} />
                </div>

                <h3>{service.title}</h3>

                <p style={{ color: colors.textLight, lineHeight: 1.7 }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AGENDA */}
      <section id="agenda" className="section">
        <div className="container grid-2">
          <div>
            <p className="section-label">Agenda en línea</p>

            <h2 style={{ fontSize: "40px", marginBottom: "20px" }}>
              Reserva una consulta fácilmente
            </h2>

            <p style={{ color: colors.textLight, lineHeight: 1.7 }}>
              Selecciona el día y horario disponible directamente desde la
              agenda del doctor.
            </p>
          </div>

          <div className="soft-card">
            <div className="agenda-box">
              <iframe
                src={doctorConfig.cal}
                title="Agenda tu consulta"
                className="cal-iframe"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section-white">
        <div className="container grid-3">
          {doctorConfig.testimonials.map((text, index) => (
            <div key={index} className="card">
              <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#facc15" color="#facc15" />
                ))}
              </div>

              <p style={{ color: colors.textLight }}>“{text}”</p>

              <p style={{ marginTop: "16px", fontWeight: "bold" }}>
                Paciente {index + 1}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section">
        <div className="container grid-2">
          <div>
            <p className="section-label">Contacto</p>

            <h2 style={{ fontSize: "40px" }}>¿Tienes dudas?</h2>

            <div className="contact-list">
              <div style={{ display: "flex", gap: "12px" }}>
                <Phone />
                {doctorConfig.phone}
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <Mail />
                {doctorConfig.email}
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <MapPin />
                {doctorConfig.city}
              </div>
            </div>
          </div>

          <div className="soft-card">
            <form className="form">
              <input placeholder="Nombre" />
              <input placeholder="Correo o teléfono" />
              <textarea placeholder="Mensaje" rows={5} />

              <button type="button" className="primary-button">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* WHATSAPP FLOATING BUTTON */}
      <span className="whatsapp-label">Agenda por WhatsApp</span>

      <a
        className="whatsapp-float"
        href={`https://wa.me/${cleanWhatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Enviar mensaje por WhatsApp"
      >
        <MessageCircle size={30} />
      </a>

      {/* FOOTER */}
<footer
  style={{
    background: colors.white,
    borderTop: `1px solid ${colors.border}`,
    padding: "30px",
    textAlign: "center",
    color: colors.textLight,
  }}
>
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      alignItems: "center",
    }}
  >
    <p style={{ margin: 0 }}>
      © 2026 {doctorConfig.name}
    </p>

    <a
      href="/privacy.html"
      target="_blank"
      rel="noreferrer"
      style={{
        color: colors.primary,
        textDecoration: "none",
        fontWeight: 600,
      }}
    >
      Aviso de Privacidad
    </a>
  </div>
</footer>
    </div>
  );
}