// src/pages/DashboardPage.tsx
import {useEffect, useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {DataTable} from '../components/ui/DataTable';
import {LoadingSpinner} from '../components/shared/LoadingSpinner';
import {Layout} from '../components/layouts/Layout.tsx';
import {Box, Button, Grid, Typography} from '@mui/material';
import {useAppointments} from '../hooks/useAppointment';
import {useTrucksOnSite} from '../hooks/useTrucksOnSite';
import {useWarehouses} from '../hooks/useWarehouses';
import type {AppointmentStatus} from '../types/appointmentStatus';
import {usePurchaseOrders} from '../hooks/usePurchaseOrders';
import {LastUpdated} from '../components/shared/LastUpdated';
import {StatCard} from "../components/shared/StatCard.tsx";

export const DashboardPage = () => {
    const navigate = useNavigate();
    const {data: appointments, isLoading: appointmentsLoading, error} = useAppointments();
    const {data: trucksData, isLoading: trucksLoading} = useTrucksOnSite();
    const {data: warehousesData = [], isLoading: warehousesLoading} = useWarehouses();
    const {data: purchaseOrders = [], isLoading: poLoading} = usePurchaseOrders();
    const [selectedAppointment, setSelectedAppointment] = useState<AppointmentStatus | null>(null);

    const handleRowClick = (id: string) => {
        if (id === '') {
            setSelectedAppointment(null);
            return;
        }
        const found = appointments?.find(a => a.app.appointmentId.id === id) || null;
        setSelectedAppointment(found);
    };

    useEffect(() => {
        document.title = 'Warehouse Dashboard';
    }, []);

    if (appointmentsLoading || trucksLoading || warehousesLoading || poLoading) return <LoadingSpinner/>;
    if (error)
        return (
            <Layout title="Warehouse Dashboard">
                <Box color="error.main" sx={{p: 3}}>
                    Error loading appointments: {error.message}
                </Box>
            </Layout>
        );

    return (
        <Layout title="Warehouse Dashboard">
            <Box>
                <Button
                    component={Link}
                    to="/appointments/new"
                    variant="contained"
                    color="primary"
                    sx={{mb: 3}}
                >
                    Create New Appointment
                </Button>

                <Typography variant="h5">Dashboard updated in real time, click on the rows/cards for details.</Typography>

                <Grid container spacing={3} sx={{mb: 4, mt: 2}}>
                    <Grid>
                        <StatCard
                            title="Total Appointments"
                            value={appointments?.length ?? 0}
                            color="secondary"
                        />
                    </Grid>
                    <Grid>
                        <StatCard
                            title="Trucks On Site"
                            value={trucksData?.numberOfTrucks ?? '—'}
                            color="primary"
                        />
                    </Grid>
                    <Grid>
                        <StatCard
                            title="Warehouses"
                            value={warehousesData?.length ?? 0}
                            color="success"
                            onClick={() => navigate('/all-warehouses')}
                        />
                    </Grid>
                    <Grid>
                        <StatCard
                            title="Purchase Orders"
                            value={poLoading ? '...' : purchaseOrders.length}
                            color="info"
                            onClick={() => navigate('/purchase-orders')}
                        />
                    </Grid>
                </Grid>

                <DataTable
                    data={appointments || []}
                    onRowClick={handleRowClick}
                    selectedAppointment={selectedAppointment}
                />

                <LastUpdated/>
            </Box>
        </Layout>
    );
};