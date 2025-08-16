// src/pages/CreateAppointmentPage.tsx
import { Typography, Paper } from '@mui/material';
import { CreateAppointmentForm } from '../components/forms/CreateAppointmentForm';
import { DashboardLayout } from '../components/layouts/DashboardLayout';

export const CreateAppointmentPage = () => {
    return (
        <DashboardLayout>
            <Paper sx={{ p: 3, mt: 2 }}>
    <Typography variant="h5" gutterBottom>
    Create New Truck Appointment
    </Typography>
    <Typography variant="body1" color="text.secondary" paragraph>
    Schedule a truck arrival for raw material delivery.
    </Typography>
    <CreateAppointmentForm />
    </Paper>
    </DashboardLayout>
);
};