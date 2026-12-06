import type { WeddingConfig } from '../types/wedding';

interface WeddingLogoProps {
  wedding: Pick<WeddingConfig, 'brideName' | 'groomName' | 'weddingDate'>;
  className?: string;
}

export function WeddingLogo({ wedding, className = 'w-full h-full block' }: WeddingLogoProps) {
  const initial = (name: string) => (Array.from(name.trim())[0] || '').toLocaleUpperCase();
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(wedding.weddingDate);
  const date = new Date(dateOnly ? `${wedding.weddingDate}T00:00:00` : wedding.weddingDate);
  const dateLabel = date.toLocaleDateString('en-GB', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  }).replaceAll('/', '.');

  return (
    <svg
      role="img"
      aria-label={`${wedding.brideName} & ${wedding.groomName} wedding logo`}
      viewBox="0 0 200 240"
      width="200"
      height="240"
      className={className}
    >
      <rect width="200" height="240" fill="#FAF7F2" />
      <path d="M14 230V102a86 86 0 0 1 172 0v128Z" fill="#F4E8D6" stroke="#C9A984" strokeWidth="2" />
      <g transform="translate(100 52)">
        <path d="M0 10C-15 12-24 5-25-2C-12-4-5 1 0 10C5 1 12-4 25-2C24 5 15 12 0 10Z" fill="#659C65" />
        <path d="M0 7C-21 3-22-9-17-17C-7-15-1-7 0 7Z" fill="#D88C9E" />
        <path d="M0 7C21 3 22-9 17-17C7-15 1-7 0 7Z" fill="#D88C9E" />
        <path d="M0 8C-12-4-8-18 0-25C8-18 12-4 0 8Z" fill="#E9ADBC" />
      </g>
      <text x="100" y="125" textAnchor="middle" fill="#38232B" fontFamily="Georgia, serif" fontSize="27" fontWeight="bold">
        {initial(wedding.brideName)} &amp; {initial(wedding.groomName)}
      </text>
      <text x="100" y="148" textAnchor="middle" fill="#8B4459" fontFamily="Arial, sans-serif" fontSize="11" letterSpacing="3">
        VIVAAH
      </text>
      <text x="100" y="190" textAnchor="middle" fill="#7B7168" fontFamily="Georgia, serif" fontSize="12" fontStyle="italic">
        {dateLabel}
      </text>
    </svg>
  );
}
