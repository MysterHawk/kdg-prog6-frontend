import {Chip, type SxProps} from '@mui/material';

interface StatusBadgeProps {
    status: string;
}

const statusStyles: Record<string, SxProps> = {
    ON_TIME: { backgroundColor: '#e8f5e8', color: '#2e7d32' },
    EARLY: { backgroundColor: '#fff8e1', color: '#c68c00' },
    LATE: { backgroundColor: '#ffebee', color: '#c62828' },
    PENDING: { backgroundColor: '#f5f5f5', color: '#5f6368' },
};

export const StatusBadge = ({ status }: StatusBadgeProps) => {
    return (
        <Chip
            label={status.replace('_', ' ')}
            size="small"
            sx={{
                fontWeight: 'bold',
                ...statusStyles[status] || { backgroundColor: '#e0e0e0', color: 'black' },
            }}
        />
    );
};