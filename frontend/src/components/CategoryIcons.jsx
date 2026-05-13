const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function BirthdayIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M5 22h14v-7H5z" />
      <path d="M5 15c0-3 3-3 3-6 0-1.5-1-2.5-1-2.5M17 15c0-3-3-3-3-6 0-1.5 1-2.5 1-2.5M12 15c0-3 3-3 3-6 0-1.5-1-2.5-1-2.5" />
      <line x1="12" y1="2" x2="12" y2="4" />
      <line x1="8" y1="2" x2="8" y2="4" />
      <line x1="16" y1="2" x2="16" y2="4" />
    </svg>
  );
}

export function WeddingIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M6 21V11a6 6 0 0112 0v10" />
      <path d="M4 21h16" />
      <path d="M8 11V8a4 4 0 018 0v3" />
      <path d="M12 3V1" />
      <circle cx="12" cy="6" r="1" />
    </svg>
  );
}

export function AnniversaryIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M12 21s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 11c0 5.5-7 10-7 10z" />
    </svg>
  );
}

export function CupcakeIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M7 13h10l-1 8H8z" />
      <path d="M9 13V10a3 3 0 016 0v3" />
      <path d="M12 4V2" />
      <circle cx="12" cy="7" r="0.8" />
    </svg>
  );
}

export function CustomIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

export function WomensDayIcon(props) {
  return (
    <svg {...ICON_PROPS} {...props}>
      <path d="M12 3l1.7 4 4.3.5-3.1 3 .8 4.3L12 12.8 8.3 14.8l.8-4.3-3.1-3 4.3-.5L12 3z" />
    </svg>
  );
}

/** Pick an icon component by category name (case-insensitive, falls back to CustomIcon). */
// eslint-disable-next-line react-refresh/only-export-components
export function iconForCategory(name) {
  const n = (name || '').toLowerCase();
  if (n.includes('birthday')) return BirthdayIcon;
  if (n.includes('wedding')) return WeddingIcon;
  if (n.includes('anniversary')) return AnniversaryIcon;
  if (n.includes('cupcake') || n.includes('pastr')) return CupcakeIcon;
  if (n.includes('women')) return WomensDayIcon;
  return CustomIcon;
}
