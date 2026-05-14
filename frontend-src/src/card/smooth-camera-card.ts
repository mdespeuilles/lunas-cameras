/**
 * Carte Lovelace `smooth-camera-card` — Phase 1.
 *
 * Grille de flux live des caméras configurées. Chaque vignette utilise le
 * composant partagé <live-stream> (lazy-load + mesure de latence), qui
 * délègue à <ha-camera-stream> de HA.
 *
 * Le choix du flux (sub vs main, WebRTC natif) se configure côté Frigate
 * et intégration Frigate, pas ici : la carte pointe une entité caméra.
 *
 * Interactions :
 *   - tap vignette        -> plein écran (overlay).
 *   - bouton archives     -> navigation vers le panel.
 *   - toggle surveillance -> si `surveillance_toggle` est configuré.
 */
import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { baseStyles, buttonStyles } from "@shared/theme";
import { navigate, hasFrigateComponent } from "@shared/ha-connection";
import type { HomeAssistant } from "@shared/types";
import "@shared/live-stream";

interface CameraConfig {
  /** Entité caméra HA, ex. "camera.camera_salon". */
  entity: string;
  /** Libellé affiché. À défaut, l'entity_id. */
  name?: string;
}

interface SmoothCameraCardConfig {
  type: string;
  cameras?: CameraConfig[];
  /** Chemin du panel archives. */
  panel_path?: string;
  /** Entité input_boolean du mode surveillance. */
  surveillance_toggle?: string;
  /** Affiche la latence de démarrage sur chaque vignette (debug). */
  show_stats?: boolean;
}

@customElement("smooth-camera-card")
export class SmoothCameraCard extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @state() private _config?: SmoothCameraCardConfig;
  /** Caméra affichée en plein écran (null = aucune). */
  @state() private _fullscreen: CameraConfig | null = null;

  setConfig(config: SmoothCameraCardConfig): void {
    if (!config.cameras?.length) {
      throw new Error("smooth-camera-card : au moins une caméra requise.");
    }
    this._config = config;
  }

  getCardSize(): number {
    const n = this._config?.cameras?.length ?? 1;
    return Math.ceil(n / 2) * 2 + 1;
  }

  /**
   * Largeur souhaitée dans les dashboards en mode "sections".
   *
   * `columns: "full"` force la pleine largeur de la section, quelle que
   * soit sa configuration. C'est la valeur spéciale documentée par HA
   * pour ça (un simple `12` n'est qu'un défaut, pas une contrainte).
   * `min_columns` autorise l'utilisateur à rétrécir la carte via
   * l'éditeur s'il le souhaite (ex. la mettre à mi-largeur).
   * On omet `rows` -> la hauteur s'adapte au contenu.
   */
  getGridOptions(): {
    columns: number | string;
    min_columns: number;
  } {
    return { columns: "full", min_columns: 6 };
  }

  // ─── interactions ────────────────────────────────────────────────────────
  private _openPanel(): void {
    navigate(this._config?.panel_path ?? "/lunas-cameras");
  }

  private _toggleSurveillance(): void {
    const ent = this._config?.surveillance_toggle;
    if (!ent) return;
    this.hass.callWS({
      type: "call_service",
      domain: "input_boolean",
      service: "toggle",
      service_data: { entity_id: ent },
    });
  }

  private _openFullscreen(cam: CameraConfig): void {
    this._fullscreen = cam;
  }

  private _closeFullscreen(): void {
    this._fullscreen = null;
  }

  // ─── rendu ───────────────────────────────────────────────────────────────
  override render() {
    if (!this._config || !this.hass) return nothing;

    const frigateOk = hasFrigateComponent(this.hass);
    const cams = this._config.cameras ?? [];

    return html`
      <ha-card>
        <div class="header">
          <span class="title">Caméras</span>
          <div class="actions">
            ${this._renderSurveillanceToggle()}
            <button class="lc-btn" @click=${this._openPanel}>
              📁 Archives
            </button>
          </div>
        </div>

        ${!frigateOk
          ? html`<div class="warn">
              ⚠️ Intégration Frigate introuvable sur ce Home Assistant.
            </div>`
          : nothing}

        <div class="grid">
          ${cams.map((cam) => this._renderCamera(cam))}
        </div>
      </ha-card>

      ${this._fullscreen ? this._renderFullscreen(this._fullscreen) : nothing}
    `;
  }

  private _renderSurveillanceToggle() {
    const ent = this._config?.surveillance_toggle;
    if (!ent) return nothing;
    const on = this.hass.states[ent]?.state === "on";
    return html`
      <button
        class="lc-btn ${on ? "lc-btn--primary" : ""}"
        @click=${this._toggleSurveillance}
        title="Mode surveillance"
      >
        ${on ? "🛡️ Surveillance ON" : "Surveillance OFF"}
      </button>
    `;
  }

  private _renderCamera(cam: CameraConfig) {
    const name = cam.name ?? cam.entity;
    return html`
      <div
        class="cam-tile"
        @click=${() => this._openFullscreen(cam)}
        title="Agrandir ${name}"
      >
        <live-stream
          .hass=${this.hass}
          .entity=${cam.entity}
          ?show-stats=${this._config?.show_stats ?? false}
        ></live-stream>
        <span class="cam-name">${name}</span>
      </div>
    `;
  }

  private _renderFullscreen(cam: CameraConfig) {
    const name = cam.name ?? cam.entity;
    return html`
      <div class="fs-overlay" @click=${this._closeFullscreen}>
        <div class="fs-inner" @click=${(e: Event) => e.stopPropagation()}>
          <div class="fs-bar">
            <span>${name}</span>
            <button class="lc-btn" @click=${this._closeFullscreen}>
              ✕ Fermer
            </button>
          </div>
          <live-stream
            .hass=${this.hass}
            .entity=${cam.entity}
            show-stats
          ></live-stream>
        </div>
      </div>
    `;
  }

  static override styles = [
    baseStyles,
    buttonStyles,
    css`
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        gap: 12px;
      }
      .title {
        font-size: 18px;
        font-weight: 500;
      }
      .actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .warn {
        margin: 0 16px 12px;
        padding: 8px 12px;
        border-radius: 8px;
        background: var(--error-color, #f44336);
        color: #fff;
        font-size: 13px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--lc-gap);
        padding: 0 16px 16px;
      }
      /* Une seule caméra -> pleine largeur. */
      .grid:has(.cam-tile:only-child) {
        grid-template-columns: 1fr;
      }
      .cam-tile {
        position: relative;
        cursor: pointer;
        border-radius: 8px;
        overflow: hidden;
        transition: transform 0.12s ease;
      }
      .cam-tile:hover {
        transform: scale(1.01);
      }
      .cam-name {
        position: absolute;
        left: 8px;
        bottom: 8px;
        font-size: 12px;
        color: #fff;
        background: rgba(0, 0, 0, 0.55);
        padding: 2px 8px;
        border-radius: 4px;
        pointer-events: none;
      }
      /* Overlay plein écran. */
      .fs-overlay {
        position: fixed;
        inset: 0;
        z-index: 99;
        background: rgba(0, 0, 0, 0.85);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
      }
      .fs-inner {
        width: min(1100px, 100%);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .fs-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #fff;
        font-size: 15px;
      }
    `,
  ];
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}
window.customCards = window.customCards || [];
window.customCards.push({
  type: "smooth-camera-card",
  name: "Smooth Camera Card",
  description: "Aperçu live des caméras avec accès rapide au panel archives.",
});

console.info(
  "%c LUNAS-CAMERAS %c smooth-camera-card v0.3 (Phase 1) ",
  "background:#03a9f4;color:#fff;border-radius:3px 0 0 3px;padding:2px 4px;",
  "background:#555;color:#fff;border-radius:0 3px 3px 0;padding:2px 4px;",
);
