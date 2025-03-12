import http from "..";
import { MachineLocker, MachineLockerInput, SuccessResponse } from "./types";

namespace machineLocker {
  export const list = (data: MachineLockerInput) =>
    http.post<MachineLocker[]>("/services/machine/locker/list", {
      body: data,
      hasAuth: true,
    });

  export const openSelected = (data: MachineLockerInput) =>
    http.post<SuccessResponse>("/services/machine/locker/open-selected", {
      body: data,
      hasAuth: true,
    });

  export const openAll = (data: MachineLockerInput) =>
    http.post<SuccessResponse>("/services/machine/locker/open-all", {
      body: data,
      hasAuth: true,
    });
}

export default machineLocker;
