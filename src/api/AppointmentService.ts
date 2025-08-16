import axios from 'axios';
import type {AppointmentStatus} from "../types/appointmentStatus.ts";
import type {CreateAppointmentRequest} from "../types/createAppointment.ts";

const API_BASE = 'http://localhost:8090/api/appointments';

const appointmentApi = axios.create({
    baseURL: API_BASE,
});

// Get all appointment statuses
export const fetchAppointmentStatuses = async (): Promise<AppointmentStatus[]> => {
    const response = await appointmentApi.get<AppointmentStatus[]>('/status');
    return response.data;
};

export const createAppointment = async (
    appointmentData: CreateAppointmentRequest
): Promise<void> => {
    const response = await fetch(`${API_BASE}/create`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to create appointment: ${errorText}`);
    }
};