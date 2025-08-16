import axios from 'axios';
import type {AppointmentStatus} from "../types/appointmentStatus.ts";

const API_BASE = 'http://localhost:8090/api';

const appointmentApi = axios.create({
    baseURL: API_BASE,
});

// Get all appointment statuses
export const fetchAppointmentStatuses = async (): Promise<AppointmentStatus[]> => {
    const response = await appointmentApi.get<AppointmentStatus[]>('/appointments/status');
    return response.data;
};