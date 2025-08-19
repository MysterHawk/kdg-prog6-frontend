// src/hooks/usePurchaseOrders.ts
import { useQuery } from '@tanstack/react-query';
import { fetchPurchaseOrderStatuses } from '../api/PurchaseOrderService';
import type { PurchaseOrderStatus } from '../types/PurchaseOrderStatus';

export const usePurchaseOrders = () => {
    return useQuery<PurchaseOrderStatus[], Error>({
        queryKey: ['purchaseOrders'],
        queryFn: fetchPurchaseOrderStatuses,
        refetchInterval: 10000, // Poll every 10 seconds
        staleTime: 5000,
        retry: false,
    });
};