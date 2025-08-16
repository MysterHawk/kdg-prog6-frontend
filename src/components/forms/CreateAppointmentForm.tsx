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
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import {useState} from 'react';
import {v4 as uuidv4} from 'uuid';
import {useCreateAppointment} from '../../hooks/useAppointment';
import type {CreateAppointmentRequest} from '../../types/createAppointment.ts';
import {RawMaterial} from '../../types/RawMaterial.ts';

// Use Grid2 for MUI v5+ layout (replaces old Grid with xs/sm)
const Grid2 = Grid as typeof Grid & { item?: boolean; container?: boolean };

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

    const {mutate, isPending} = useCreateAppointment();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name as keyof CreateAppointmentRequest]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSelectChange = (e: SelectChangeEvent<RawMaterial>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name as string]: value }));
        // Clear error when user changes selection
        if (errors[name as keyof CreateAppointmentRequest]) {
            setErrors((prev) => ({ ...prev, [name as string]: undefined }));
        }
    };

    const generateSellerId = () => {
        const newId = uuidv4();
        setFormData((prev) => ({...prev, sellerId: newId}));
    };

    // Set current date and time (to the nearest minute) in ISO format for datetime-local
    const setToday = () => {
        const now = new Date();
        // Add 10 minutes to the current time
        now.setMinutes(now.getMinutes() + 10);

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');

        const isoDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
        setFormData((prev) => ({...prev, timeOfArrival: isoDateTime}));

        // Clear error if any
        if (errors.timeOfArrival) {
            setErrors((prev) => ({...prev, timeOfArrival: undefined}));
        }
    };

    const goBack = () => {
        window.history.back();
    };

    const validate = (): boolean => {
        const newErrors: Partial<Record<keyof CreateAppointmentRequest, string>> = {};

        if (!formData.sellerId) newErrors.sellerId = 'Seller ID is required';
        if (!formData.licensePlate)
            newErrors.licensePlate = 'License plate is required';
        else if (!/^[A-Z0-9]{5,8}$/.test(formData.licensePlate))
            newErrors.licensePlate = 'License plate must be 5–8 uppercase letters/digits';

        if (!formData.timeOfArrival) newErrors.timeOfArrival = 'Arrival time is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            mutate(
                {...formData},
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
                        // Redirect to home page after showing notification
                        setTimeout(() => {
                            window.location.href = '/';
                        }, 1500); // Wait 1.5 seconds to show the notification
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
        <Box component="form" onSubmit={handleSubmit} sx={{mt: 3, p: 2, borderRadius: 1}}>
            <Typography variant="h6" gutterBottom>
                Create New Appointment
            </Typography>

            <Grid2 container spacing={2} alignItems="center">
                {/* Seller ID */}
                <Grid2>
                    <TextField
                        fullWidth
                        label="Seller ID"
                        name="sellerId"
                        value={formData.sellerId}
                        onChange={handleInputChange}
                        error={!!errors.sellerId}
                        helperText={errors.sellerId}
                        InputProps={{
                            readOnly: true,
                        }}
                    />
                </Grid2>

                {/* Generate UUID Button */}
                <Grid2>
                    <Button
                        variant="outlined"
                        onClick={generateSellerId}
                        fullWidth
                        sx={{height: '100%'}}
                    >
                        Generate UUID
                    </Button>
                </Grid2>

                {/* License Plate */}
                <Grid2>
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
                </Grid2>

                {/* Raw Material */}
                <Grid2>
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
                </Grid2>

                {/* Time of Arrival */}
                <Grid2>
                    <TextField
                        fullWidth
                        label="Time of Arrival"
                        name="timeOfArrival"
                        type="datetime-local"
                        value={formData.timeOfArrival}
                        onChange={handleInputChange}
                        error={!!errors.timeOfArrival}
                        helperText={errors.timeOfArrival}
                        InputLabelProps={{
                            shrink: true,
                        }}
                    />
                </Grid2>

                {/* Set Today Button */}
                <Grid2>
                    <Button
                        variant="contained"
                        color="secondary"
                        fullWidth
                        onClick={setToday}
                        sx={{height: '100%'}}
                    >
                        Set Today
                    </Button>
                </Grid2>

                {/* Action Buttons */}
                <Grid2>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        disabled={isPending}
                        fullWidth
                        size="large"
                    >
                        {isPending ? 'Creating...' : 'Create Appointment'}
                    </Button>
                </Grid2>

                <Grid2>
                    <Button
                        variant="outlined"
                        onClick={goBack}
                        fullWidth
                        size="large"
                        sx={{height: '100%'}}
                    >
                        Go Back
                    </Button>
                </Grid2>
            </Grid2>

            <Snackbar
                open={openSnackbar}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={
                        snackbarMessage.includes('successfully') ? 'success' : 'error'
                    }
                    sx={{width: '100%'}}
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </Box>
    );
};