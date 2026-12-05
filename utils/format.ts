export function formatDelay(minutes: number): { text: string; color: string; badgeBg: string } {
  if (minutes <= 0) {
    return {
      text: 'On Time',
      color: 'text-[#059669]',
      badgeBg: 'bg-[#00D09C] text-[#1A1A1A] border-[#00D09C]',
    };
  }
  if (minutes < 15) {
    return {
      text: `${minutes}m Late`,
      color: 'text-amber-700',
      badgeBg: 'bg-amber-100 text-amber-900 border-amber-200',
    };
  }
  if (minutes < 60) {
    return {
      text: `${minutes}m Late`,
      color: 'text-rose-700',
      badgeBg: 'bg-rose-100 text-rose-900 border-rose-200',
    };
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return {
    text: mins > 0 ? `${hours}h ${mins}m Late` : `${hours}h Late`,
    color: 'text-rose-700',
    badgeBg: 'bg-rose-100 text-rose-900 border-rose-200',
  };
}

export function formatDistance(km: number): string {
  return `${Math.round(km)} km`;
}

export function formatTimeAgo(isoTimestamp: string): string {
  const diffMs = Date.now() - new Date(isoTimestamp).getTime();
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 10) return 'Just now';
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  return `${Math.floor(diffMin / 60)}h ago`;
}
