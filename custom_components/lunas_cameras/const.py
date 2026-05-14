"""Constantes pour l'intégration Lunas Cameras."""

DOMAIN = "lunas_cameras"

# Base URL sous laquelle les fichiers JS sont servis
URL_BASE = "/lunas_cameras"

# Modules JS frontend à enregistrer comme ressources Lovelace.
# (le panel est enregistré séparément, pas besoin d'être une ressource Lovelace)
CARD_FILENAME = "smooth-camera-card.js"
PANEL_FILENAME = "frigate-panel.js"

# Configuration du panel sidebar
PANEL_URL_PATH = "lunas-cameras"
PANEL_TITLE = "Caméras"
PANEL_ICON = "mdi:cctv"
PANEL_COMPONENT_NAME = "frigate-panel"
