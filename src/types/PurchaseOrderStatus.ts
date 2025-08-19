export interface PurchaseOrderStatus {
    purchaseOrderId: string;
    poNumber: string;
    buyerId: string;
    customerNumber: string;
    buyerName: string;
    totalQuantity: number;
    fulfilledQuantity: number;
    createdAt: string; // ISO date
    fulfilledAt: string | null; // ISO date or null
}