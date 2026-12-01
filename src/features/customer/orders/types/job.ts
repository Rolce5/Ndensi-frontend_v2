export type JobStatus = 'OPEN' | 'MATCHING' | 'OFFERED' | 'ACCEPTED' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED' | 'COMPLETED' | 'CANCELLED' | 'FAILED'
export type JobType = 'WATER_DELIVERY' | 'WASTE_PICKUP' | 'WASTE_DELIVERY'

export interface Job {
  id: string;
  type: JobType;
  from: string;
  to: string;
  qty: number;
  unit: string;
  status: JobStatus;
  fee: number;
  km: number;
  orderId?: string;
  txId?: string;
  offered: boolean;
  code: string;
}
