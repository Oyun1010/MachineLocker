export interface Base {
  id: number;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date;
}

export interface MachineLocker extends Base {
  machine_name: string;
  cabinet_id: string;
  locker_id: string;
  has_item: boolean;
  code: string;
}

export interface MachineLockerInput {
  machine_name: string;
  machine_locker_id?: number;
}

export interface MachineLockerFilter {
  machine_name: string;
  cabinet_id?: string;
  locker_id?: string;
  has_item?: boolean;
}

export type SuccessResponse = { success: boolean };
