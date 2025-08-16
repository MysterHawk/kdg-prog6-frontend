import type {Appointment} from "./appointment.ts";

export interface AppointmentStatus {
    app: Appointment;
    status: 'ON_TIME' | 'EARLY' | 'LATE' | 'PENDING';
    amount: string | null; // ISO duration like PT1H10M
}