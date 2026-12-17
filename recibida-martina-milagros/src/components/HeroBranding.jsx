import React from 'react';
import heroPhoto from '../assets/hero-girls.jpg';

export default function HeroBranding({ stage = 'EXAM', remainingDays = 0 }) {
  const isExam = stage === 'EXAM';
  const targetDateFormatted = isExam ? '18 · 12 · 26' : '19 · 12 · 26';
  const countdownLabel = isExam ? 'DÍAS PARA RECIBIRSE' : 'DÍAS PARA LA FIESTA';

  return (
    <div className="hero-branding-card">
      {/* 1. Header con foto de las chicas y textos superpuestos estilo tarjeta Imagen 3 */}
      <div className="hero-photo-cover-wrapper">
        <img
          src={heroPhoto}
          alt="Martina & Milagros — Recibida Psicopedagogía"
          className="hero-photo-cover-img"
          loading="eager"
        />

        {/* Overlay oscuro/elegante para contraste tipográfico idéntico a la ref 3 */}
        <div className="hero-photo-cover-overlay">
          {/* Monograma M & M */}
          <div className="hero-monogram">
            <span className="mono-letter">M</span>
            <span className="hero-monogram-amp">&amp;</span>
            <span className="mono-letter">M</span>
          </div>

          {/* Nombres en mayúsculas espaciadas */}
          <h2 className="hero-cover-names">MARTINA &amp; MILAGROS</h2>

          {/* Fecha del evento */}
          <div className="hero-cover-date">{targetDateFormatted}</div>

          {/* Gran número de días y etiqueta */}
          <div className="hero-cover-countdown">
            <span className="hero-cover-days-number">{remainingDays}</span>
            <span className="hero-cover-days-label">{countdownLabel}</span>
          </div>
        </div>
      </div>

      {/* 2. Cuerpo de la tarjeta inferior: 01 — ¡NOS RECIBIMOS! */}
      <div className="hero-intro-body">
        <div className="hero-chapter-tag">
          <span className="chapter-number">01</span>
          <span className="chapter-line"></span>
          <span className="chapter-text">¡NOS RECIBIMOS!</span>
        </div>

        <h1 className="hero-main-serif-title">Nos recibimos</h1>

        <div className="hero-intro-quote-block">
          <p className="hero-intro-profession">Psicopedagogas.</p>
          <p className="hero-intro-paragraph">
            Sin vueltas ni fiesta gigante: solo con quienes de verdad importan. 🎓✨
          </p>
        </div>
      </div>
    </div>
  );
}
