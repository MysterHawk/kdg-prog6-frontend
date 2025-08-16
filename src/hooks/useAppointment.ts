import { useQuery } from '@tanstack/react-query';
import {fetchAppointmentStatuses} from "../api/AppointmentService.ts";

export const useAppointments = () => {
    return useQuery({
        queryKey: ['appointments'],
        queryFn: fetchAppointmentStatuses,
        refetchInterval: 10000, // Poll every 10 seconds
        staleTime: 5000,
        retry: false,
    });
};