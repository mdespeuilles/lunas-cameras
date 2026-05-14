"""Intégration Lunas Cameras.

Cette intégration ne crée aucune entité. Son rôle est uniquement frontend :
  1. Servir les bundles JS (carte + panel) en statique.
  2. Enregistrer la carte Lovelace `smooth-camera-card` comme ressource,
     pour que l'utilisateur n'ait pas à l'ajouter manuellement.
  3. Enregistrer le panel `frigate-panel` dans la sidebar.

Pas de config_flow : l'intégration s'active simplement en étant présente
dans configuration.yaml via `lunas_cameras:` (ou découverte par défaut).
"""
from __future__ import annotations

import hashlib
import logging
import os

import voluptuous as vol
from homeassistant.components.frontend import async_register_built_in_panel
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant
from homeassistant.helpers.typing import ConfigType

from .const import (
    CARD_FILENAME,
    DOMAIN,
    PANEL_COMPONENT_NAME,
    PANEL_FILENAME,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    URL_BASE,
)

_LOGGER = logging.getLogger(__name__)

# Accepte une entrée `lunas_cameras:` vide (sans options) dans
# configuration.yaml. Aucune option n'est exposée pour l'instant.
CONFIG_SCHEMA = vol.Schema(
    {DOMAIN: vol.Schema({}, extra=vol.ALLOW_EXTRA)},
    extra=vol.ALLOW_EXTRA,
)


def _file_hash(path: str) -> str:
    """Hash court du contenu d'un fichier, pour le cache-busting d'URL.

    À chaque build, le contenu des bundles change donc le hash change.
    L'URL `...js?v=<hash>` devient unique : ni le navigateur ni un cache
    intermédiaire (Cloudflare Tunnel par ex.) ne renvoient une version
    périmée.
    """
    try:
        with open(path, "rb") as fh:
            return hashlib.sha1(fh.read()).hexdigest()[:8]
    except OSError:
        # Fichier absent au moment du setup : on dégrade sans casser.
        return "0"


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Mise en place de l'intégration au démarrage de HA."""
    frontend_dir = os.path.join(os.path.dirname(__file__), "frontend")

    # 1. Servir le dossier frontend/ en statique sous URL_BASE.
    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(
                URL_BASE,
                frontend_dir,
                cache_headers=False,  # facilite le dev ; on durcira plus tard
            )
        ]
    )
    _LOGGER.debug("Fichiers statiques Lunas Cameras servis depuis %s", frontend_dir)

    # Hash des bundles, calculé une fois au setup, pour le cache-busting.
    card_hash = _file_hash(os.path.join(frontend_dir, CARD_FILENAME))
    panel_hash = _file_hash(os.path.join(frontend_dir, PANEL_FILENAME))

    # 2. Enregistrer la carte Lovelace comme module JS.
    #    `add_extra_js_url` charge le module sur toutes les vues Lovelace,
    #    ce qui rend `type: custom:smooth-camera-card` disponible sans
    #    manipulation manuelle des ressources par l'utilisateur.
    card_url = f"{URL_BASE}/{CARD_FILENAME}?v={card_hash}"
    try:
        from homeassistant.components.frontend import add_extra_js_url

        add_extra_js_url(hass, card_url)
        _LOGGER.debug("Carte Lovelace enregistrée : %s", card_url)
    except ImportError:
        _LOGGER.warning(
            "add_extra_js_url indisponible ; ajoutez %s manuellement "
            "dans les ressources Lovelace.",
            card_url,
        )

    # 3. Enregistrer le panel dans la sidebar.
    panel_url = f"{URL_BASE}/{PANEL_FILENAME}?v={panel_hash}"
    async_register_built_in_panel(
        hass,
        component_name="custom",
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        frontend_url_path=PANEL_URL_PATH,
        require_admin=False,
        config={
            "_panel_custom": {
                "name": PANEL_COMPONENT_NAME,
                "module_url": panel_url,
                "embed_iframe": False,
                "trust_external": False,
            }
        },
    )
    _LOGGER.info("Panel Lunas Cameras enregistré dans la sidebar (%s)", PANEL_URL_PATH)

    return True
