export const formatDuration = (isoDuration: string | null): string => {
    if (!isoDuration) return '-';

    const match = isoDuration.match(/P(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?/);
    if (!match) return isoDuration;

    const hours = match[1] ? parseInt(match[1], 10) : 0;
    const minutes = match[2] ? parseInt(match[2], 10) : 0;
    const seconds = match[3] ? parseInt(match[3], 10) : 0;

    let result = '';
    if (hours > 0) result += `${hours}h `;
    if (minutes > 0) result += `${minutes}m`;
    if (hours === 0 && minutes === 0 && seconds > 0) result += `${seconds}s`;

    return result.trim() || '0m';
};

export const formatTime = (iso: string | null): string => {
    if (!iso) return '-';
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const formatDate = (iso: string): string => {
    return new Date(iso).toLocaleDateString();
};