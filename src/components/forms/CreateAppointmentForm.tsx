// src/components/forms/CreateAppointmentForm.tsx
import {
    Box,
    Button,
    TextField,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Grid,
    Alert,
    Snackbar,
    Typography,
    Paper,
    Divider,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useCreateAppointment } from '../../hooks/useAppointment';
import type { CreateAppointmentRequest } from '../../types/createAppointment.ts';
import { RawMaterial } from '../../types/RawMaterial.ts';
import { LoadingSpinner } from '../shared/LoadingSpinner';

const rawMaterials = Object.values(RawMaterial);

export const CreateAppointmentForm = () => {
    const [formData, setFormData] = useState<CreateAppointmentRequest>({
        sellerId: '',
        licensePlate: '',
        rawMaterial: RawMaterial.GYPSUM,
        timeOfArrival: '',
    });
    const [errors, setErrors] = useState<Partial<Record<keyof CreateAppointmentRequest, string>>>({});
    const [openSnackbar, setOpenSnackbar] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const { mutate, isPending } = useCreateAppointment();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof CreateAppointmentRequest]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSelectChange = (e: SelectChangeEvent<RawMaterial>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name as string]: value }));
        if (errors[name as keyof CreateAppointmentRequest]) {
            setErrors((prev) => ({ ...prev, [name as string]: undefined }));
        }
    };

    const generateSellerId = () => {
        const newId = uuidv4();
        setFormData((prev) => ({ ...prev, sellerId: newId }));
    };

    const setToday = () => {
        const now = new Date();
        now.setMinutes(now.getMinutes() + 10);
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const isoDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
        setFormData((prev) => ({ ...prev, timeOfArrival: isoDateTime }));
        if (errors.timeOfArrival) {
            setErrors((prev) => ({ ...prev, timeOfArrival: undefined }));
        }
    };

    const goBack = () => {
        window.history.back();
    };

    const validate = (): boolean => {
        const newErrors: Partial<Record<keyof CreateAppointmentRequest, string>> = {};
        if (!formData.sellerId) newErrors.sellerId = 'Seller ID is required';
        if (!formData.licensePlate) {
            newErrors.licensePlate = 'License plate is required';
        } else if (!/^[A-Z0-9]{5,8}$/.test(formData.licensePlate)) {
            newErrors.licensePlate = 'License plate must be 5–8 uppercase letters/digits';
        }
        if (!formData.timeOfArrival) newErrors.timeOfArrival = 'Arrival time is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            mutate(
                { ...formData },
                {
                    onSuccess: () => {
                        setSnackbarMessage('Appointment created successfully!');
                        setOpenSnackbar(true);
                        setFormData({
                            sellerId: '',
                            licensePlate: '',
                            rawMaterial: RawMaterial.GYPSUM,
                            timeOfArrival: '',
                        });
                    },
                    onError: (error: any) => {
                        setSnackbarMessage(error.message || 'Failed to create appointment.');
                        setOpenSnackbar(true);
                    },
                }
            );
        }
    };

    const handleCloseSnackbar = () => {
        setOpenSnackbar(false);
    };

    return (
        <Paper sx={{ p: 3, mt: 2, borderRadius: 2, maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h5" gutterBottom sx={{ color: 'primary.main', fontWeight: 600 }}>
                Create New Appointment
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
                Schedule a truck arrival for raw material delivery.
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Box component="form" onSubmit={handleSubmit}>
                {/* Seller ID */}
                <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 500, color: 'text.primary' }}>
                    Seller Information
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={8}>
                        <TextField
                            fullWidth
                            label="Seller ID"
                            name="sellerId"
                            value={formData.sellerId}
                            onChange={handleInputChange}
                            error={!!errors.sellerId}
                            helperText={errors.sellerId}
                            InputProps={{ readOnly: true }}
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <Button
                            variant="contained"
                            onClick={generateSellerId}
                            fullWidth
                            disabled={isPending}
                            sx={{ height: '100%' }}
                        >
                            Generate UUID
                        </Button>
                    </Grid>
                </Grid>

                {/* Truck Details */}
                <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 500, color: 'text.primary' }}>
                    Truck Details
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={6}>
                        <TextField
                            fullWidth
                            label="License Plate"
                            name="licensePlate"
                            value={formData.licensePlate}
                            onChange={handleInputChange}
                            error={!!errors.licensePlate}
                            helperText={errors.licensePlate}
                            placeholder="e.g. ABC124"
                        />
                    </Grid>
                    <Grid item xs={6}>
                        <FormControl fullWidth error={!!errors.rawMaterial}>
                            <InputLabel>Raw Material</InputLabel>
                            <Select
                                name="rawMaterial"
                                value={formData.rawMaterial}
                                onChange={handleSelectChange}
                                label="Raw Material"
                            >
                                {rawMaterials.map((material) => (
                                    <MenuItem key={material} value={material}>
                                        {material}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>

                {/* Arrival Time */}
                <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 500, color: 'text.primary' }}>
                    Arrival Schedule
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={8}>
                        <TextField
                            fullWidth
                            label="Time of Arrival"
                            name="timeOfArrival"
                            type="datetime-local"
                            value={formData.timeOfArrival}
                            onChange={handleInputChange}
                            error={!!errors.timeOfArrival}
                            helperText={errors.timeOfArrival}
                            InputLabelProps={{ shrink: true }}
                            inputProps={{
                                min: new Date(Date.now() + 10 * 60000).toISOString().slice(0, 16),
                            }}
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={setToday}
                            fullWidth
                            disabled={isPending}
                            sx={{ height: '100%' }}
                        >
                            Set Today
                        </Button>
                    </Grid>
                </Grid>

                {/* Actions */}
                <Grid container spacing={2}>
                    <Grid item xs={6}>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            disabled={isPending}
                            fullWidth
                            startIcon={isPending ? <LoadingSpinner /> : null}
                            sx={{ py: 1.5, fontSize: '1rem', fontWeight: 600 }}
                        >
                            {isPending ? 'Creating...' : 'Create Appointment'}
                        </Button>
                    </Grid>
                    <Grid item xs={6}>
                        <Button
                            variant="outlined"
                            onClick={goBack}
                            fullWidth
                            disabled={isPending}
                            sx={{ py: 1.5, fontSize: '1rem', fontWeight: 600 }}
                        >
                            Cancel
                        </Button>
                    </Grid>
                </Grid>
            </Box>

            <Snackbar open={openSnackbar} autoHideDuration={6000} onClose={handleCloseSnackbar}>
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbarMessage.includes('successfully') ? 'success' : 'error'}
                    sx={{ width: '100%' }}
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </Paper>
    );
};