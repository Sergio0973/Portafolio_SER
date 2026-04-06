import { Languages } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface LanguageToggleProps {
  className?: string;
  onToggle?: () => void;
}

/**
 * Single button that flips between Spanish and English UI copy.
 * Shows the current direction (ES → EN or EN → ES) so users know
 * exactly what will happen when they press it.
 */
export default function LanguageToggle({ className, onToggle }: LanguageToggleProps) {
  const { language, toggleLanguage, t } = useLanguage();

  const isSpanish = language === 'es';
  const directionLabel = isSpanish ? 'ES → EN' : 'EN → ES';
  const actionText = isSpanish
    ? t('languageToggle.toEnglish')
    : t('languageToggle.toSpanish');

  const handleClick = () => {
    toggleLanguage();
    onToggle?.();
  };

  return (
    <button
      onClick={handleClick}
      className={[
        'flex items-center gap-2 px-3 py-1 bg-jjk-purple/20 hover:bg-jjk-purple/30',
        'border border-jjk-purple/50 rounded-lg transition-colors text-sm font-bold',
        'shadow-md shadow-jjk-purple/10',
        className
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={actionText}
    >
      <Languages className="w-4 h-4 shrink-0" />
      <span className="hidden sm:inline">{actionText}</span>
      <span className="font-mono text-xs sm:text-sm">{directionLabel}</span>
    </button>
  );
}
