/**
 * Types partagés : modèle de données Frigate + interface HA minimale.
 *
 * Volontairement partiels — on type ce qu'on consomme réellement, pas
 * l'intégralité de l'API. À compléter au fil des phases.
 */

// ─── Home Assistant ────────────────────────────────────────────────────────

/** Objet `hass` injecté par HA dans la carte et le panel. */
export interface HomeAssistant {
  states: Record<string, HassEntity>;
  config: HassConfig;
  themes: unknown;
  language: string;
  connection: HassConnection;
  callApi: <T>(
    method: "GET" | "POST" | "PUT" | "DELETE",
    path: string,
    parameters?: Record<string, unknown>,
  ) => Promise<T>;
  callWS: <T>(msg: Record<string, unknown>) => Promise<T>;
  // Présent pour la navigation programmatique.
  // (la carte déclenche `location-changed` ; cf. ha-connection.ts)
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed: string;
  last_updated: string;
}

export interface HassConfig {
  components: string[];
  // …autres champs ignorés pour l'instant
}

export interface HassConnection {
  subscribeMessage: <T>(
    callback: (msg: T) => void,
    subscribeMsg: Record<string, unknown>,
  ) => Promise<() => void>;
  sendMessagePromise: <T>(msg: Record<string, unknown>) => Promise<T>;
}

/** Une config_entry telle que renvoyée par le WS `config_entries/get`. */
export interface ConfigEntry {
  entry_id: string;
  domain: string;
  title: string;
  // `data` n'est pas exposé par le WS standard ; on déduit le client_id
  // autrement (cf. frigate-client.ts).
}

// ─── Frigate ───────────────────────────────────────────────────────────────

/** Un évènement Frigate (objet détecté). Champs principaux de /api/events. */
export interface FrigateEvent {
  id: string;
  camera: string;
  label: string;
  sub_label: string | null;
  zones: string[];
  start_time: number; // epoch secondes
  end_time: number | null; // null = évènement en cours
  has_clip: boolean;
  has_snapshot: boolean;
  thumbnail: string | null; // base64 (selon endpoint)
  data?: {
    score?: number;
    top_score?: number;
    [k: string]: unknown;
  };
}

/** Filtres applicables à GET /api/events. */
export interface EventQuery {
  cameras?: string[];
  labels?: string[];
  zones?: string[];
  after?: number; // epoch s
  before?: number; // epoch s
  has_clip?: boolean;
  has_snapshot?: boolean;
  limit?: number;
}

/** Entrée de GET /api/events/summary (compteurs par jour/caméra/label). */
export interface EventSummaryRow {
  camera: string;
  label: string;
  day: string; // YYYY-MM-DD
  count: number;
  zones: string[];
}

/** Message MQTT publié sur frigate/events. */
export interface FrigateEventMessage {
  type: "new" | "update" | "end";
  before: FrigateEvent;
  after: FrigateEvent;
}
