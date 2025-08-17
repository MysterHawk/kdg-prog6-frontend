export interface WarehouseActivity {
    id: string;
    activityType: 'INCOMING' | 'OUTGOING';
    weight: number;
    date: string; // ISO string
}