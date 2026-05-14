/**
 * Fragments CSS partagés, basés sur les variables de thème HA.
 *
 * Principe : on ne définit AUCUNE couleur en dur. On consomme les
 * variables HA (`--primary-color`, `--card-background-color`, etc.) pour
 * que la carte et le panel suivent automatiquement le thème clair/sombre
 * de l'utilisateur.
 */
import { css } from "lit";

/** Reset léger + variables d'espacement locales. */
export const baseStyles = css`
  :host {
    --lc-gap: 8px;
    --lc-radius: 12px;
    --lc-muted: var(--secondary-text-color);
    box-sizing: border-box;
  }
  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }
`;

/** Style d'un bouton discret cohérent avec HA. */
export const buttonStyles = css`
  .lc-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    border: none;
    border-radius: 8px;
    padding: 6px 12px;
    font-size: 14px;
    font-family: inherit;
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    transition: background 0.15s ease;
  }
  .lc-btn:hover {
    background: var(--divider-color);
  }
  .lc-btn--primary {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
`;
