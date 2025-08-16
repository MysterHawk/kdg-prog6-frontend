import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {createAppointment, fetchAppointmentStatuses} from "../api/AppointmentService.ts";
import type {CreateAppointmentRequest} from "../types/createAppointment.ts";

export const useAppointments = () => {
    return useQuery({
        queryKey: ['appointments'],
        queryFn: fetchAppointmentStatuses,
        refetchInterval: 10000, // Poll every 10 seconds
        staleTime: 5000,
        retry: false,
    });
};

export const useCreateAppointment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateAppointmentRequest) => createAppointment(data),
        onSuccess: () => {
            // Optionally invalidate and refetch appointment lists
            queryClient.invalidateQueries({ queryKey: ['appointments'] });
        },
    });
};