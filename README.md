# Lunas Cameras

Intégration Home Assistant qui fournit deux éléments frontend pour exploiter
[Frigate](https://frigate.video/) plus confortablement :

- **`smooth-camera-card`** — une carte Lovelace légère pour l'aperçu live des
  caméras, avec accès rapide aux archives.
- **`frigate-panel`** — un panel plein écran dans la sidebar, dédié à la
  navigation dans les enregistrements (timeline, liste d'évènements, player).

L'intégration ne crée aucune entité : son rôle est uniquement de servir et
d'enregistrer ces deux composants. Elle s'appuie sur l'intégration **Frigate**
(à installer séparément via HACS) et son proxy API.

> Statut : **Phase 0** — scaffold fonctionnel. La carte et le panel s'affichent,
> détectent l'intégration Frigate, mais les fonctionnalités (live WebRTC,
> timeline, player) sont à venir.

## Prérequis

- Home Assistant OS (testé), HA ≥ 2024.11
- L'[intégration Frigate](https://github.com/blakeblackshear/frigate-hass-integration)
  installée et configurée
- Une instance Frigate 0.16+ par Home Assistant

## Installation (HACS, custom repository)

1. HACS → menu ⋮ → *Custom repositories*
2. Ajouter l'URL de ce dépôt, catégorie **Integration**
3. Installer *Lunas Cameras*
4. Ajouter `lunas_cameras:` dans `configuration.yaml`
5. Redémarrer Home Assistant

Après redémarrage :

- le panel **Caméras** apparaît dans la sidebar ;
- la carte est utilisable dans n'importe quel dashboard via
  `type: custom:smooth-camera-card`.

## Utilisation de la carte

```yaml
type: custom:smooth-camera-card
cameras:
  - entity: camera.camera_couloir
    stream: camera_couloir_sub
    name: Couloir
  - entity: camera.camera_salon
    stream: camera_salon_sub
    name: Salon
panel_path: /lunas-cameras
surveillance_toggle: input_boolean.mode_surveillance
```

## Développement

Le code frontend (TypeScript + [Lit](https://lit.dev/)) vit dans `frontend-src/`.
Les bundles compilés sont écrits dans
`custom_components/lunas_cameras/frontend/` et **versionnés** (HACS installe le
repo tel quel, sans étape de build).

```bash
cd frontend-src
npm install
npm run build        # build carte + panel
npm run dev:card     # rebuild auto de la carte en watch
npm run dev:panel    # rebuild auto du panel en watch
npm run typecheck    # vérification TypeScript
```

### Cycle de dev sur HAOS

1. Monter `/config` via l'add-on Samba (ou utiliser Studio Code Server).
2. Copier `custom_components/lunas_cameras/` dans `/config/custom_components/`.
3. Pour itérer sur le frontend : laisser `npm run dev:*` tourner, recopier le
   `.js` modifié, puis *hard refresh* du navigateur (Ctrl/Cmd+Shift+R).
   Un redémarrage HA complet n'est nécessaire que pour les changements Python.

## Architecture

```
custom_components/lunas_cameras/
├── __init__.py          sert les fichiers statiques, enregistre carte + panel
├── const.py
├── manifest.json
└── frontend/
    ├── smooth-camera-card.js   (bundle compilé)
    └── frigate-panel.js        (bundle compilé)

frontend-src/
├── src/
│   ├── shared/          client API Frigate, helpers HA, types, thème
│   ├── card/            source de la carte
│   └── panel/           source du panel
└── vite.config.ts       build mono-entrée (TARGET=card|panel)
```

Toutes les requêtes Frigate passent par le proxy de l'intégration HA
(`/api/frigate/...`) : une seule authentification, pas de CORS, Frigate n'a
pas besoin d'être exposé.

## Roadmap

- **Phase 1** — carte : grille live WebRTC (sub-stream), lazy-load, badges
  d'évènements, bouton archives.
- **Phase 2** — panel : layout, live grid, liste d'évènements filtrable,
  player HLS, deep-linking depuis la carte.
- **Phase 3** — timeline pleine largeur scrubable, markers par caméra/label,
  sync timeline ↔ player, MQTT temps réel.
- **Phase 4** — raccourcis clavier, persistance des filtres, téléchargement de
  clips, packaging final.
