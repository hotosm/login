import WaRelativeTime from '@awesome.me/webawesome/dist/react/relative-time/index.js';
import { useLanguage } from '../../contexts/LanguageContext';

export interface RelativeTimeProps
  extends Omit<React.ComponentProps<typeof WaRelativeTime>, 'date'> {
  /** ISO date string or Date. */
  date: string | Date;
}

// "3 days ago" in the current language, with the full date on hover.
function RelativeTime({ date, ...props }: RelativeTimeProps) {
  const { currentLanguage } = useLanguage();
  const value = typeof date === 'string' ? new Date(date) : date;
  const absolute = new Intl.DateTimeFormat(currentLanguage, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(value);

  return (
    <span title={absolute}>
      <WaRelativeTime date={value} lang={currentLanguage} sync {...props} />
    </span>
  );
}

export default RelativeTime;
