/**
 * Panel sidebar `frigate-panel`.
 *
 * Phase 0 : hello-world structuré. Topbar avec bouton retour, détection
 * de l'intégration Frigate, lecture des query params (deep-linking).
 * Les phases suivantes ajouteront : live grid, timeline pleine largeur,
 * event list filtrable, player HLS.
 *
 * HA injecte dans un panel custom les propriétés : `hass`, `narrow`,
 * `route`, `panel`.
 */
import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { baseStyles, buttonStyles } from "@shared/theme";
import { navigate, getFrigateEntries } from "@shared/ha-connection";
import type { HomeAssistant, ConfigEntry } from "@shared/types";

interface PanelRoute {
  prefix: string;
  path: string;
}

@customElement("frigate-panel")
export class FrigatePanel extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) route?: PanelRoute;
  @property({ attribute: false }) panel?: unknown;

  @state() private _frigateEntries: ConfigEntry[] = [];
  @state() private _loading = true;
  /** Caméra ciblée via deep-link (?camera=...). */
  @state() private _focusCamera: string | null = null;

  override connectedCallback(): void {
    super.connectedCallback();
    this._readQueryParams();
  }

  protected override willUpdate(changed: Map<string, unknown>): void {
    // Dès que `hass` est dispo, on détecte l'instance Frigate (une fois).
    if (changed.has("hass") && this.hass && this._loading) {
      this._detectFrigate();
    }
  }

  private _readQueryParams(): void {
    const params = new URLSearchParams(window.location.search);
    this._focusCamera = params.get("camera");
  }

  private async _detectFrigate(): Promise<void> {
    this._frigateEntries = await getFrigateEntries(this.hass);
    this._loading = false;
  }

  /** Retour vers le dashboard caméra. */
  private _goBack(): void {
    // Phase 0 : retour générique. Plus tard, chemin configurable
    // (ex. mémoriser la vue d'origine passée en query param).
    navigate("/lovelace/camera");
  }

  override render() {
    return html`
      <div class="topbar">
        <button class="lc-btn back" @click=${this._goBack}>← Retour</button>
        <span class="title">Caméras — Archives</span>
      </div>

      <div class="body">
        ${this._loading
          ? html`<p class="muted">Détection de l'intégration Frigate…</p>`
          : this._renderStatus()}
      </div>
    `;
  }

  private _renderStatus() {
    const n = this._frigateEntries.length;

    if (n === 0) {
      return html`
        <p class="status status--ko">
          ⚠️ Aucune intégration Frigate détectée sur ce Home Assistant.
        </p>
        <p class="muted">
          Installez et configurez l'intégration Frigate (via HACS) pour
          utiliser ce panel.
        </p>
      `;
    }

    return html`
      <p class="status status--ok">
        ✅ ${n === 1 ? "Instance Frigate détectée" : `${n} instances Frigate détectées`}
      </p>
      <ul class="muted">
        ${this._frigateEntries.map(
          (e) => html`<li>${e.title} <code>(${e.entry_id.slice(0, 8)}…)</code></li>`,
        )}
      </ul>
      ${this._focusCamera
        ? html`<p class="muted">Deep-link reçu — caméra ciblée :
            <code>${this._focusCamera}</code></p>`
        : nothing}
      <p class="muted small">
        Phase 0 — build Vite OK. Timeline, event list et player à venir.
      </p>
    `;
  }

  static override styles = [
    baseStyles,
    buttonStyles,
    css`
      :host {
        display: block;
        height: 100%;
        background: var(--primary-background-color);
        color: var(--primary-text-color);
        font-family: var(--paper-font-body1_-_font-family, sans-serif);
      }
      .topbar {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        background: var(--app-header-background-color, var(--primary-color));
        color: var(--app-header-text-color, #fff);
      }
      .topbar .back {
        background: rgba(255, 255, 255, 0.16);
        color: inherit;
      }
      .topbar .back:hover {
        background: rgba(255, 255, 255, 0.28);
      }
      .title {
        font-size: 16px;
        font-weight: 500;
      }
      .body {
        padding: 24px 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .status {
        margin: 0;
        font-weight: 500;
      }
      .status--ok {
        color: var(--success-color, #4caf50);
      }
      .status--ko {
        color: var(--error-color, #f44336);
      }
      .muted {
        margin: 0;
        color: var(--secondary-text-color);
        font-size: 14px;
      }
      .small {
        font-size: 12px;
      }
      code {
        font-family: var(--code-font-family, monospace);
        background: var(--secondary-background-color);
        padding: 1px 5px;
        border-radius: 4px;
      }
      ul {
        margin: 0;
        padding-left: 20px;
      }
    `,
  ];
}

console.info(
  "%c LUNAS-CAMERAS %c frigate-panel chargé ",
  "background:#03a9f4;color:#fff;border-radius:3px 0 0 3px;padding:2px 4px;",
  "background:#555;color:#fff;border-radius:0 3px 3px 0;padding:2px 4px;",
);
