import type {AppointmentId} from "./appointmentId.ts";
import type {RawMaterial} from "./RawMaterial.ts";

export type CreateAppointment = {
    id?: AppointmentId;
    sellerId: string;
    licensePlate: string;
    rawMaterial: RawMaterial;
    timeOfArrival: string; // ISO string
    status?: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
};

export type CreateAppointmentRequest = Omit<CreateAppointment, 'id' | 'status'>;