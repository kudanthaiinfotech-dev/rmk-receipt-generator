export default function RmkLogo({ className = 'w-12 h-12', variant = 'dark' }) {
  const isLight = variant === 'light';
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="RMK Cars and Bikes Logo"
    >
      <circle
        cx="40"
        cy="40"
        r="37"
        fill={isLight ? '#FFFFFF' : '#0B1F4B'}
        stroke={isLight ? '#1D4ED8' : '#60A5FA'}
        strokeWidth="3"
      />
      <circle
        cx="40"
        cy="40"
        r="31"
        stroke={isLight ? '#93C5FD' : '#2563EB'}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      {/* Stylized car silhouette + speed arc */}
      <path
        d="M17 44C17 40 20 37 24 36L29 28C30.5 25.5 33 24 36 24H46C49 24 51.5 25.5 53 28L57.5 35.5C61 36.5 63 39.5 63 43V47C63 48.1 62.1 49 61 49H57.5C57 52 54.5 54 51.5 54C48.5 54 46 52 45.5 49H34.5C34 52 31.5 54 28.5 54C25.5 54 23 52 22.5 49H19C17.9 49 17 48.1 17 47V44Z"
        fill={isLight ? '#1D4ED8' : '#3B82F6'}
      />
      <path
        d="M31.5 28.5L28 35H52L48.5 28.5C47.7 27.2 46.3 26.5 44.8 26.5H35.2C33.7 26.5 32.3 27.2 31.5 28.5Z"
        fill={isLight ? '#EFF6FF' : '#0B1F4B'}
      />
      <circle cx="28.5" cy="49" r="4" fill={isLight ? '#0B1F4B' : '#FFFFFF'} />
      <circle cx="51.5" cy="49" r="4" fill={isLight ? '#0B1F4B' : '#FFFFFF'} />
      <text
        x="40"
        y="66"
        textAnchor="middle"
        fill={isLight ? '#0B1F4B' : '#FFFFFF'}
        fontSize="10"
        fontWeight="800"
        letterSpacing="1.5"
        fontFamily="Inter, sans-serif"
      >
        RMK
      </text>
    </svg>
  );
}
