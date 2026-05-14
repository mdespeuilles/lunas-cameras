/**
 * Client de l'API Frigate.
 *
 * Tous les appels passent par le PROXY de l'intégration HA Frigate :
 *   /api/frigate/<client_id>/<...>
 * ou, en mono-instance (cas par défaut) :
 *   /api/frigate/<...>
 *
 * Avantages : une seule auth (celle de HA), pas de CORS, pas besoin de
 * joindre Frigate directement depuis le navigateur.
 *
 * Côté HA, ce proxy est exposé par la config `lovelace`/`http` de
 * l'intégration Frigate ; les chemins ci-dessous correspondent à
 * l'API HTTP Frigate 0.16.
 */
import type { EventQuery, EventSummaryRow, FrigateEvent } from "./types";

export class FrigateClient {
  /**
   * @param clientId  identifiant de l'instance (vide si mono-instance).
   *                  Quand non vide, il s'insère dans le chemin du proxy.
   */
  constructor(private readonly clientId: string = "") {}

  /** Préfixe du proxy HA, avec ou sans client_id. */
  private get base(): string {
    return this.clientId
      ? `/api/frigate/${this.clientId}`
      : `/api/frigate`;
  }

  /**
   * GET /api/events — liste filtrée d'évènements.
   * Note : on passe par fetch (et non hass.callApi) car ces endpoints
   * renvoient parfois du binaire (clips, snapshots) ; pour le JSON ça
   * reste un simple fetch authentifié par le cookie de session HA.
   */
  async getEvents(query: EventQuery = {}): Promise<FrigateEvent[]> {
    const params = new URLSearchParams();
    if (query.cameras?.length) params.set("cameras", query.cameras.join(","));
    if (query.labels?.length) params.set("labels", query.labels.join(","));
    if (query.zones?.length) params.set("zones", query.zones.join(","));
    if (query.after !== undefined) params.set("after", String(query.after));
    if (query.before !== undefined) params.set("before", String(query.before));
    if (query.has_clip !== undefined)
      params.set("has_clip", query.has_clip ? "1" : "0");
    if (query.has_snapshot !== undefined)
      params.set("has_snapshot", query.has_snapshot ? "1" : "0");
    params.set("limit", String(query.limit ?? 100));

    const url = `${this.base}/events?${params.toString()}`;
    const res = await fetch(url, { credentials: "same-origin" });
    if (!res.ok) {
      throw new Error(`Frigate /events : HTTP ${res.status}`);
    }
    return (await res.json()) as FrigateEvent[];
  }

  /**
   * GET /api/events/summary — compteurs agrégés par jour/caméra/label.
   * Utilisé pour la densité de la timeline.
   */
  async getEventsSummary(timezone: string): Promise<EventSummaryRow[]> {
    const params = new URLSearchParams({ timezone, has_clip: "1" });
    const url = `${this.base}/events/summary?${params.toString()}`;
    const res = await fetch(url, { credentials: "same-origin" });
    if (!res.ok) {
      throw new Error(`Frigate /events/summary : HTTP ${res.status}`);
    }
    return (await res.json()) as EventSummaryRow[];
  }

  /**
   * URL du clip d'un évènement, en HLS.
   * Frigate 0.16 sert les clips en HLS fragmenté (master.m3u8) — c'est le
   * format recommandé (le MP4 progressif ne passe pas partout, ex. iOS).
   * À consommer avec hls.js.
   */
  clipHlsUrl(eventId: string): string {
    return `${this.base}/vod/event/${eventId}/master.m3u8`;
  }

  /** URL de la vignette d'un évènement (JPEG). */
  thumbnailUrl(eventId: string): string {
    return `${this.base}/events/${eventId}/thumbnail.jpg`;
  }

  /** URL du snapshot pleine résolution d'un évènement (JPEG). */
  snapshotUrl(eventId: string): string {
    return `${this.base}/events/${eventId}/snapshot.jpg`;
  }
}
