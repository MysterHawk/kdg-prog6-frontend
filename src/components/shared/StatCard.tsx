// src/components/ui/StatCard.tsx
import { Paper, Typography } from '@mui/material';

interface StatCardProps {
    title: string;
    value: React.ReactNode;
    color: 'primary' | 'secondary' | 'success' | 'info';
    onClick?: () => void;
}

export const StatCard = ({ title, value, color, onClick }: StatCardProps) => (
    <Paper
        sx={{
            p: 3,
            textAlign: 'center',
            bgcolor: `${color}.light`,
            color: 'white',
            cursor: onClick ? 'pointer' : 'default',
            '&:hover': onClick ? { bgcolor: `${color}.dark` } : {},
        }}
        onClick={onClick}
    >
        <Typography variant="h5">{value}</Typography>
        <Typography variant="body2">{title}</Typography>
    </Paper>
);