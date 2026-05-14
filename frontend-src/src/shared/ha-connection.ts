/**
 * Helpers de connexion / navigation Home Assistant.
 */
import type { ConfigEntry, HomeAssistant } from "./types";

/**
 * Navigation programmatique dans HA.
 * HA écoute l'évènement `location-changed` sur `window` pour router sans
 * rechargement complet.
 */
export function navigate(path: string, replace = false): void {
  if (replace) {
    history.replaceState(null, "", path);
  } else {
    history.pushState(null, "", path);
  }
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace } }));
}

/**
 * Récupère les config_entries du domaine `frigate`.
 * Sert à détecter l'instance Frigate locale et son éventuel identifiant.
 */
export async function getFrigateEntries(
  hass: HomeAssistant,
): Promise<ConfigEntry[]> {
  try {
    const entries = await hass.callWS<ConfigEntry[]>({
      type: "config_entries/get",
    });
    return entries.filter((e) => e.domain === "frigate");
  } catch (err) {
    console.error("[lunas-cameras] échec config_entries/get :", err);
    return [];
  }
}

/**
 * Indique si l'intégration Frigate est présente sur ce HA.
 * Vérification légère via la liste des composants chargés.
 */
export function hasFrigateComponent(hass: HomeAssistant): boolean {
  return hass.config.components.includes("frigate");
}
