import React from 'react';
import styles from '../css/program.module.css';

interface HandlesIconRowProps {
  /** Array of texture filenames from assets/tardis/textures/item/handles (e.g., ['handles_if', 'handles_door_open.png']) */
  icons: string[];
  /** Optional gap between icons in pixels (default: 8) */
  gap?: number;
  /** Optional custom size in pixels (default: 64) */
  size?: number;
}

const BASE_RAW_URL =
  'https://raw.githubusercontent.com/eccentricdevotion/TARDIS-Resource-Pack/refs/heads/master/assets/tardis/textures/item/handles/';

function formatLabel(filename: string): string {
  return filename
    .replace(/\.png$/i, '')
    .replace(/^handles_/, '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function HandlesIconRow({
  icons,
  gap = 8,
  size = 48,
}: HandlesIconRowProps): JSX.Element {
  return (
    <div
      className={styles.iconRow}
      style={{ gap: `${gap}px` }}
      role="list"
    >
      {icons.map((icon, index) => {
        const cleanName = icon.endsWith('.png') ? icon : `${icon}.png`;
        const label = formatLabel(cleanName);

        return (
          <div
            key={`${cleanName}-${index}`}
            className={styles.tooltipWrapper}
            role="listitem"
            tabIndex={0}
            aria-label={label}
          >
            <img
              src={`${BASE_RAW_URL}/${cleanName}`}
              alt={label}
              width={size}
              height={size}
              className={styles.icon}
              style={{ width: `${size}px`, height: `${size}px` }}
              loading="lazy"
            />
            <span className={styles.tooltip} role="tooltip">
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
