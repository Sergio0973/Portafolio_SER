import { Languages } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

interface LanguageToggleProps {
  className?: string;
  onToggle?: () => void;
}

/**
 * Botón único que alterna entre Español e Inglés.
 * Muestra la dirección (ES → EN o EN → ES) para indicar claramente la acción.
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
      type="button"
      onClick={handleClick}
      className={[
        'inline-flex items-center gap-2 px-3 py-1.5 bg-jjk-purple/20 hover:bg-jjk-purple/30',
        'border border-jjk-purple/50 rounded-lg transition-colors text-sm font-bold cursor-pointer whitespace-nowrap shrink-0',
        'shadow-md shadow-jjk-purple/10',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={actionText}
      title={actionText}
    >
      <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span className="hidden lg:inline">{actionText}</span>
      <span className="font-mono text-xs sm:text-sm">{directionLabel}</span>
    </button>
  );
}
