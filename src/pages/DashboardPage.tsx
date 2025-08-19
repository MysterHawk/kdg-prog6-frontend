// src/pages/DashboardPage.tsx
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DataTable } from '../components/ui/DataTable';
import { LoadingSpinner } from '../components/shared/LoadingSpinner';
import { DashboardLayout } from '../components/layouts/DashboardLayout';
import {Typography, Box, Button, Paper, Grid, CircularProgress} from '@mui/material';
import { useAppointments } from '../hooks/useAppointment';
import { useTrucksOnSite } from '../hooks/useTrucksOnSite';
import { useWarehouses } from '../hooks/useWarehouses';
import type { AppointmentStatus } from '../types/appointmentStatus';
import {usePurchaseOrders} from "../hooks/usePurchaseOrders.ts";

export const DashboardPage = () => {
    const navigate = useNavigate();
    const { data: appointments, isLoading: appointmentsLoading, error } = useAppointments();
    const { data: trucksData, isLoading: trucksLoading } = useTrucksOnSite();
    const [lastUpdated, setLastUpdated] = useState<string>('');
    const { data: warehousesData = [], isLoading: warehousesLoading } = useWarehouses();
    const [selectedAppointment, setSelectedAppointment] = useState<AppointmentStatus | null>(null);
    const { data: purchaseOrders = [], isLoading: poLoading } = usePurchaseOrders();

    const handleRowClick = (id: string) => {
        if (id === '') {
            // Empty ID means close the panel
            setSelectedAppointment(null);
            return;
        }

        if (appointments) {
            const found = appointments.find(a => a.app.appointmentId.id === id);
            if (found) {
                setSelectedAppointment(found);
            }
        }
    };

    useEffect(() => {
        document.title = 'Warehouse Dashboard';
        const interval = setInterval(() => {
            setLastUpdated(new Date().toLocaleTimeString());
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    if (appointmentsLoading || trucksLoading || warehousesLoading || poLoading) return <LoadingSpinner />;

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
            {/* Header Button */}
            <Button
                component={Link}
                to="/appointments/new"
                variant="contained"
                color="primary"
                sx={{
                    '&:hover': {
                        backgroundColor: 'primary.main',
                        color: 'white',
                    },
                    mb: 3,
                }}
            >
                Create New Appointment
            </Button>
            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid>
                    <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'secondary.light', color: 'white' }}>
                        <Typography variant="h5">{appointments?.length ?? 0}</Typography>
                        <Typography variant="body2">Total Appointments</Typography>
                    </Paper>
                </Grid>
                <Grid>
                    <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'primary.light', color: 'white' }}>
                        <Typography variant="h5">{trucksData?.numberOfTrucks ?? '—'}</Typography>
                        <Typography variant="body2">Trucks On Site</Typography>
                    </Paper>
                </Grid>
                <Grid>
                    <Paper
                        sx={{
                            p: 3,
                            textAlign: 'center',
                            bgcolor: 'success.light',
                            color: 'white',
                            cursor: 'pointer',
                            '&:hover': {
                                bgcolor: 'success.dark',
                            },
                        }}
                        onClick={() => navigate('/all-warehouses')}
                    >
                        <Typography variant="h5">{warehousesData?.length ?? 0}</Typography>
                        <Typography variant="body2">Warehouses</Typography>
                    </Paper>
                </Grid>
                <Grid>
                    <Paper
                        sx={{
                            p: 3,
                            textAlign: 'center',
                            bgcolor: 'info.light',
                            color: 'white',
                            cursor: 'pointer',
                            '&:hover': { bgcolor: 'info.dark' },
                        }}
                        onClick={() => navigate('/purchase-orders')}
                    >
                        <Typography variant="h5">
                            {poLoading ? <CircularProgress size={24} color="inherit" /> : purchaseOrders.length}
                        </Typography>
                        <Typography variant="body2">Purchase Orders</Typography>
                    </Paper>
                </Grid>
            </Grid>
            {/* Appointments Table */}
            <DataTable
                data={appointments || []}
                onRowClick={handleRowClick}
                selectedAppointment={selectedAppointment}
            />
            {/* Last Updated */}
            <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
                Last updated: {lastUpdated || new Date().toLocaleTimeString()}
            </Typography>
        </DashboardLayout>
    );
};