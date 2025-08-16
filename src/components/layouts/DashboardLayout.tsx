// src/components/layouts/DashboardLayout.tsx
import { Box, Toolbar, Typography } from '@mui/material';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    return (
        <Box
            sx={{
                width: '100%',
                minHeight: '100vh',
                bgcolor: 'background.default',
                p: { xs: 2, sm: 3, md: 4 }, // Responsive padding
                boxSizing: 'border-box',
            }}
        >
            <Toolbar /> {/* This handles AppBar offset */}
            <Typography variant="h4" gutterBottom>
                Warehouse Appointment Dashboard
            </Typography>
            {children}
        </Box>
    );
};