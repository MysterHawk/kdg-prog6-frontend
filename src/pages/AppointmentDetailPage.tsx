import {useEffect, useState} from 'react';
import {useParams, useNavigate} from 'react-router-dom';
import {
    Box,
    Typography,
    Paper,
    Button,
    CircularProgress,
    Alert,
} from '@mui/material';
import {formatTime, formatDate, formatDuration} from '../utils/formatTime';
import {StatusBadge} from '../components/ui/StatusBadge';
import {Layout} from '../components/layouts/Layout.tsx';
import {useAppointments} from "../hooks/useAppointment.ts";

export const AppointmentDetailPage = () => {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();
    const {data: appointments, isLoading} = useAppointments();
    const [appointment, setAppointment] = useState<any>(null);

    useEffect(() => {
        if (appointments && id) {
            const found = appointments.find(a => a.app.appointmentId.id === id);
            if (found) setAppointment(found);
        }
    }, [appointments, id]);

    if (isLoading) return <CircularProgress/>;
    if (!appointment) return <Alert severity="error">Appointment not found.</Alert>;

    const {app, status, amount} = appointment;

    return (
        <Layout title="Appointment Details">
            <Paper sx={{p: 3, mb: 3}}>
                <Typography variant="h5" gutterBottom>
                    Appointment Details
                </Typography>
                <Box sx={{mt: 2}}>
                    <Typography><strong>ID:</strong> {app.appointmentId.id}</Typography>
                    <Typography><strong>License Plate:</strong> {app.licensePlate.licensePlate}</Typography>
                    <Typography><strong>Raw Material:</strong> {app.rawMaterial}</Typography>
                    <Typography><strong>Planned
                        Arrival:</strong> {formatDate(app.plannedArrival)} at {formatTime(app.plannedArrival)}
                    </Typography>
                    <Typography><strong>Actual Arrival:</strong> {formatTime(app.actualArrival) || 'Not arrived'}
                    </Typography>
                    <Typography><strong>Deviation:</strong> {formatDuration(amount)}</Typography>
                    <Box display="flex" alignItems="center" gap={1}>
                        <Typography component="span"><strong>Status:</strong></Typography>
                        <StatusBadge status={status}/>
                    </Box>
                    <Typography><strong>Bridge In:</strong> {app.bridgeNumberIn || '-'}</Typography>
                    <Typography><strong>Bridge Out:</strong> {app.bridgeNumberOut || '-'}</Typography>
                    <Typography><strong>Exit Time:</strong> {formatTime(app.exitTime) || 'Not exited'}</Typography>
                </Box>
                <Button
                    variant="contained"
                    sx={{mt: 3}}
                    onClick={() => navigate('/')}
                >
                    Back to Dashboard
                </Button>
            </Paper>
        </Layout>
    );
};