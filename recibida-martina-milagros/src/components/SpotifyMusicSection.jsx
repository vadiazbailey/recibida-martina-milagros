import React from 'react';
import { ExternalLink } from 'lucide-react';

const PLAYLIST_ID = '5ubjGl8WT5j2QAblPrnLjD';
const PLAYLIST_URL = `https://open.spotify.com/playlist/${PLAYLIST_ID}`;
const PLAYLIST_APP_URI = `spotify:playlist:${PLAYLIST_ID}`;

export default function SpotifyMusicSection({
  playlistId = PLAYLIST_ID,
  height = 352
}) {
  return (
    <section className="spotify-music-section" id="musica">
      <div className="spotify-section-header">
        <span className="spotify-label-spaced">M Ú S I C A</span>
        <h3 className="spotify-main-serif-title">
          Música que no puede faltar, la lista la armamos todos
        </h3>
        <div className="spotify-decorative-line"></div>
        <p className="spotify-subtitle-clean">
          Dale play o guardá en tu Spotify.
        </p>
      </div>

      <div className="spotify-embed-wrapper">
        <iframe
          title="Playlist de Spotify: Hasta que el DJ nos saque"
          src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0`}
          width="100%"
          height={height}
          frameBorder="0"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="spotify-embed-iframe"
        ></iframe>

        <div className="spotify-fallback-actions">
          <a
            className="spotify-link-open-full"
            href={PLAYLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Abrir playlist en Spotify</span>
            <ExternalLink size={15} />
          </a>

          <a className="spotify-link-open-app" href={PLAYLIST_APP_URI}>
            Abrir en la app
          </a>
        </div>

        <p className="spotify-help-text">
          Si el reproductor no suena, tocá "Abrir playlist en Spotify".
        </p>
      </div>
    </section>
  );
}