import React from 'react';
import { Calendar, Clock, MapPin, Navigation, PartyPopper } from 'lucide-react';
import { formatSpanishDate } from '../utils/dateUtils';

export default function EventDetails({
  examTimestamp,
  partyTimestamp,
  examTimeStr,
  partyTimeStr,
  stage
}) {
  // Helper to generate Google Calendar links
  const createGoogleCalendarUrl = (title, details, location, startTimeISO, endTimeISO) => {
    const formatDate = (date) => date.toISOString().replace(/-|:|\.\d\d\d/g, '');
    const start = formatDate(new Date(startTimeISO));
    const end = formatDate(new Date(endTimeISO));
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      title
    )}&dates=${start}/${end}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(
      location
    )}`;
  };

  const examStart = new Date(examTimestamp);
  const examEnd = new Date(examTimestamp + 3 * 60 * 60 * 1000);
  const examAddress = 'Unidad Académica Cavagnaro, Calle 70 Nº 2753, Necochea';
  const examMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Unidad Academica Cavagnaro Calle 70 2753 Necochea'
  )}`;

  const examCalUrl = createGoogleCalendarUrl(
    '🎓 Último Final: Martina & Milagros - Psicopedagogas',
    '¡Acompañanos con tu energía en el último examen final de nuestra carrera!',
    examAddress,
    examStart,
    examEnd
  );

  const partyStart = new Date(partyTimestamp);
  const partyEnd = new Date(partyTimestamp + 6 * 60 * 60 * 1000);
  const partyAddress = 'Canchas de fútbol Pulsen, Necochea';
  const partyMapsUrl = 'https://maps.app.goo.gl/ruX5pBSchdg43nma7?g_st=aw';

  const partyCalUrl = createGoogleCalendarUrl(
    '🎉 Fiesta de Recibida: Martina & Milagros',
    '¡Festejamos que somos Psicopedagogas! Cena y noche inolvidable en Canchas de fútbol Pulsen, Necochea. Por favor confirmar asistencia y llevar lo que vas a tomar.',
    partyAddress,
    partyStart,
    partyEnd
  );

  const scrollToRsvp = () => {
    const el = document.getElementById('confirmar-asistencia');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="events-section">
      <div className="section-header">
        <h3 className="section-title">CRONOGRAMA DE NUESTRO SUEÑO</h3>
        <p className="section-subtitle">Dos momentos únicos que marcan el fin de una etapa y el comienzo del festejo</p>
      </div>

      <div className="events-grid">
        {/* Card 1: El Último Final */}
        <div className={`event-card ${stage === 'EXAM' ? 'card-highlighted' : 'card-completed'}`}>
          <div className="event-card-header">
            <span className="event-chip exam-chip">
              {stage === 'EXAM' ? 'Paso 1: En curso' : 'Paso 1: ¡Completado! 🎓'}
            </span>
            <span className="event-date-badge">18 DIC 2026</span>
          </div>

          <h4 className="event-name">El Último Final</h4>
          <p className="event-desc">
            Rendimos la última materia para consagrarnos como Psicopedagogas.
          </p>

          <div className="event-meta-list">
            <div className="event-meta-item">
              <Calendar size={18} className="meta-icon" />
              <span>{formatSpanishDate(examTimestamp)}</span>
            </div>
            <div className="event-meta-item">
              <Clock size={18} className="meta-icon" />
              <span>{examTimeStr} hs (Argentina UTC-3)</span>
            </div>
            <div className="event-meta-item">
              <MapPin size={18} className="meta-icon" />
              <div>
                <strong>Unidad Académica Cavagnaro</strong>
                <div className="event-address-sub">Calle 70 Nº 2753, Necochea</div>
              </div>
            </div>
          </div>

          <div className="card-actions">
            <a
              href={examMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-calendar btn-maps"
            >
              <Navigation size={16} />
              <span>Cómo llegar</span>
            </a>
            <a
              href={examCalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-calendar"
            >
              <Calendar size={16} />
              <span>Agendar</span>
            </a>
          </div>
        </div>

        {/* Card 2: La Gran Fiesta */}
        <div className={`event-card ${stage === 'PARTY' || stage === 'PARTY_CELEBRATION' ? 'card-highlighted' : ''}`}>
          <div className="event-card-header">
            <span className="event-chip party-chip">
              {stage === 'PARTY_CELEBRATION' ? '¡Es Hoy!' : 'Paso 2: La Gran Fiesta 🎉'}
            </span>
            <span className="event-date-badge">19 DIC 2026</span>
          </div>

          <h4 className="event-name">La Fiesta de Recibida</h4>
          <p className="event-desc">
            Cena, brindis, música y celebración junto a quienes más queremos. ¡Te esperamos para festejar!
          </p>

          <div className="event-meta-list">
            <div className="event-meta-item">
              <Calendar size={18} className="meta-icon" />
              <span>{formatSpanishDate(partyTimestamp)}</span>
            </div>
            <div className="event-meta-item">
              <Clock size={18} className="meta-icon" />
              <span>{partyTimeStr} hs (Argentina UTC-3)</span>
            </div>
            <div className="event-meta-item">
              <MapPin size={18} className="meta-icon" />
              <div>
                <strong>Canchas de fútbol Pulsen</strong>
                <div className="event-address-sub">Necochea, Buenos Aires</div>
                <div className="event-indication-tag">📍 ¡Se cambió el lugar de la cena! Tocá “Ver ubicación”</div>
                <div className="event-indication-tag">🥂 Llevar lo que vas a tomar • Confirmar asistencia</div>
              </div>
            </div>
          </div>

          <div className="card-actions">
            <button
              onClick={scrollToRsvp}
              className="btn-calendar btn-party-action"
            >
              <PartyPopper size={16} />
              <span>Confirmar Asistencia</span>
            </button>
            <a
              href={partyMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-calendar btn-maps"
            >
              <MapPin size={16} />
              <span>Ver ubicación</span>
            </a>
            <a
              href={partyCalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-calendar"
              title="Guardar en Google Calendar"
            >
              <Calendar size={16} />
              <span>Agendar</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
