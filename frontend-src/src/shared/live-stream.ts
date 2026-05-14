/**
 * <live-stream> — composant de flux live réutilisable (carte + panel).
 *
 * Délègue au composant natif <ha-camera-stream> de Home Assistant. C'est
 * lui qui négocie le transport : avec l'option "Frigate-native WebRTC"
 * activée dans l'intégration Frigate, on obtient du WebRTC natif via
 * go2rtc (négociation par le WebSocket HA). Robuste, gère l'auth et la
 * reconnexion, fonctionne identique en local et derrière un reverse proxy.
 *
 * Note historique : des providers "mse" et "webrtc" tapant un proxy go2rtc
 * HTTP avaient été tentés, mais l'intégration HA Frigate n'expose PAS un
 * tel proxy (son proxy /api/frigate sert events/clips/snapshots, pas le
 * live). Le provider "ha" est donc la bonne — et seule — voie.
 *
 * Lazy-load : le flux ne démarre que lorsque le composant est visible
 * (IntersectionObserver) et s'arrête dès qu'il sort du viewport. Évite de
 * faire tourner des streams quand on regarde une autre vue.
 *
 * Mesure : `_startMs` -> premier frame, exposable en overlay pour comparer
 * la latence entre sites / réseaux.
 */
import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import type { HomeAssistant } from "@shared/types";

@customElement("live-stream")
export class LiveStream extends LitElement {
  /** Objet hass (requis : c'est <ha-camera-stream> qui fait le travail). */
  @property({ attribute: false }) hass?: HomeAssistant;

  /** Entité caméra HA, ex. "camera.camera_salon". */
  @property() entity = "";

  /** Affiche l'overlay de debug (état + temps de démarrage). */
  @property({ type: Boolean, attribute: "show-stats" }) showStats = false;

  // ─── état interne ────────────────────────────────────────────────────────
  @state() private _visible = false;
  @state() private _status: "idle" | "connecting" | "playing" = "idle";
  @state() private _latencyMs: number | null = null;

  private _io?: IntersectionObserver;
  private _startMs = 0;

  // ─── cycle de vie ────────────────────────────────────────────────────────
  override connectedCallback(): void {
    super.connectedCallback();
    // Lazy-load : on observe la visibilité ; <ha-camera-stream> n'est monté
    // dans le DOM que quand le composant entre dans le viewport.
    this._io = new IntersectionObserver(
      (entries) => this._onVisibilityChange(entries[0].isIntersecting),
      { threshold: 0.1 },
    );
    this._io.observe(this);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._io?.disconnect();
  }

  private _onVisibilityChange(visible: boolean): void {
    if (visible === this._visible) return;
    this._visible = visible;
    if (visible) {
      // Démarrage : <ha-camera-stream> sera monté par le render().
      this._status = "connecting";
      this._latencyMs = null;
      this._startMs = performance.now();
    } else {
      // Sortie du viewport : on démonte, le flux s'arrête.
      this._status = "idle";
    }
  }

  /** Appelé au premier frame rendu par <ha-camera-stream>. */
  private _onVideoPlaying = (): void => {
    if (this._status === "playing") return;
    this._latencyMs = Math.round(performance.now() - this._startMs);
    this._status = "playing";
  };

  // ─── rendu ───────────────────────────────────────────────────────────────
  override render() {
    return html`
      <div class="wrap">
        ${this._renderStream()} ${this._renderOverlay()}
      </div>
    `;
  }

  private _renderStream() {
    if (!this._visible) {
      return html`<div class="placeholder">⏸︎ en pause</div>`;
    }
    if (!this.hass || !this.entity) {
      return html`<div class="placeholder error">entité non définie</div>`;
    }
    const stateObj = this.hass.states[this.entity];
    if (!stateObj) {
      return html`<div class="placeholder error">
        entité introuvable : ${this.entity}
      </div>`;
    }
    // <ha-camera-stream> est fourni par le frontend HA ; déjà chargé dans
    // la page. On lui passe l'entité et il gère tout (transport, auth,
    // reconnexion).
    return html`
      <ha-camera-stream
        .hass=${this.hass}
        .stateObj=${stateObj}
        muted
        @load=${this._onVideoPlaying}
      ></ha-camera-stream>
    `;
  }

  private _renderOverlay() {
    if (!this.showStats) return nothing;
    const label =
      this._status === "playing"
        ? `${this._latencyMs}ms`
        : this._status === "connecting"
          ? "…"
          : "⏸︎";
    return html`<div class="stats ${this._status}">${label}</div>`;
  }

  static override styles = css`
    :host {
      display: block;
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      background: #000;
      border-radius: 8px;
      overflow: hidden;
    }
    .wrap,
    video,
    ha-camera-stream {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
    }
    .placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255, 255, 255, 0.5);
      font-size: 14px;
    }
    .placeholder.error {
      color: var(--error-color, #f44336);
    }
    .stats {
      position: absolute;
      bottom: 6px;
      right: 6px;
      font-size: 11px;
      font-family: var(--code-font-family, monospace);
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.6);
      color: #fff;
      pointer-events: none;
    }
    .stats.playing {
      color: #7cfc9b;
    }
    .stats.connecting {
      color: #ffd54f;
    }
  `;
}
