// src/pages/DashboardPage.tsx
import { useEffect, useState } from 'react';
import {Link, useNavigate } from 'react-router-dom';
import { DataTable } from '../components/ui/DataTable';
import { LoadingSpinner } from '../components/shared/LoadingSpinner';
import { DashboardLayout } from '../components/layouts/DashboardLayout';
import { Typography, Box, Button } from '@mui/material';
import { useAppointments } from '../hooks/useAppointment.ts';

export const DashboardPage = () => {
    const navigate = useNavigate();
    const { data, isLoading, error } = useAppointments();
    const [lastUpdated, setLastUpdated] = useState<string>('');

    const handleRowClick = (id: string) => {
        navigate(`/appointment/${id}`);
    };

    useEffect(() => {
        document.title = 'Warehouse Dashboard';
        const interval = setInterval(() => {
            setLastUpdated(new Date().toLocaleTimeString());
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    if (isLoading) return <LoadingSpinner />;
    if (error)
        return (
            <DashboardLayout>
                <Box color="error.main" sx={{ p: 3 }}>
                    Error loading appointments: {error.message}
                </Box>
            </DashboardLayout>
        );

    return (
        <DashboardLayout>
            <Button
                component={Link}
                to="/appointments/new"
                variant="contained"
                color="primary"
                sx={{
                    '&:hover': {
                        backgroundColor: 'primary.main', // Keep same background
                        color: 'white', // Ensure text stays readable
                    },
                    mb: 2,
                }}
            >
                Create New Appointment
            </Button>
            <DataTable data={data || []} onRowClick={handleRowClick} />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
                Last updated: {lastUpdated || new Date().toLocaleTimeString()}
            </Typography>
        </DashboardLayout>
    );
};