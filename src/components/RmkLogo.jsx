import { useContext } from 'react';
import { SettingsContext } from '../context/SettingsContext';

export default function RmkLogo({ className = 'w-12 h-12', variant = 'dark' }) {
  const settingsCtx = useContext(SettingsContext);
  const logoSrc = settingsCtx?.settings?.logoUrl || '/rmk-logo.jpg';

  const borderClass =
    variant === 'light'
      ? 'border-2 border-white/80 shadow-md'
      : 'border border-blue-400/40 shadow-sm';

  return (
    <img
      src={logoSrc}
      alt="RMK Cars and Bikes Logo"
      className={`${className} rounded-xl object-cover bg-[#051230] ${borderClass}`}
    />
  );
}
