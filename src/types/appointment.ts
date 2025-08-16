import type {LicensePlate} from "./licensePlate.ts";
import type {AppointmentId} from "./appointmentId.ts";

export interface Appointment {
    appointmentId: AppointmentId;
    licensePlate: LicensePlate;
    rawMaterial: string;
    plannedArrival: string; // ISO string
    actualArrival: string | null;
    bridgeNumberIn: number;
    bridgeNumberOut: number;
    exitTime: string | null;
}

