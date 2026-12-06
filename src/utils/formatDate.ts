import { format, formatDistanceToNowStrict, isValid } from 'date-fns';

export function formatDate(date: string | Date | null | undefined): string {
  if (!date) return '';

  const parsedDate = date instanceof Date ? date : new Date(date);

  if (!isValid(parsedDate)) return '';

  const now = new Date();
  const diffInSeconds = Math.floor(
    (now.getTime() - parsedDate.getTime()) / 1000,
  );

  // Future dates
  if (diffInSeconds < 0) {
    return format(parsedDate, 'EEE, d MMM yyyy');
  }

  // Less than one minute
  if (diffInSeconds < 60) {
    return 'Just now';
  }

  // Less than seven days
  if (diffInSeconds < 7 * 24 * 60 * 60) {
    return `${formatDistanceToNowStrict(parsedDate)} ago`;
  }

  // Older dates
  return format(parsedDate, 'EEE, d MMM yyyy');
}