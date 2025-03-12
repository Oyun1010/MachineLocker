"use client";

import { useEffect, useState } from "react";
import { useRequest } from "ahooks";
import machineLocker from "@/service/locker";
import auth from "@/service/auth";
import { MachineLocker } from "@/service/type";

export default function Page() {
  const [selectedMachine, setSelectedMachine] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const machineNames = auth.getData();

  const fetchMachineLocker = useRequest(machineLocker.list, {
    manual: true,
    onError: (e) => {
      setErrorMessage("Error fetching locker data");
    },
  });

  const fetchOpenSelectedLocker = useRequest(machineLocker.openSelected, {
    manual: true,
    onSuccess: (e) => {
      console.log("Locker opened successfully:", e);
    },
    onError: (e) => {
      console.error("Error opening locker:", e);
    },
  });

  const fetchOpenAllLocker = useRequest(machineLocker.openAll, {
    manual: true,
    onSuccess: (e) => {
      console.log("All lockers opened:", e);
    },
    onError: (e) => {
      console.error("Error opening all lockers:", e);
    },
  });

  useEffect(() => {
    if (machineNames && machineNames.length > 0) {
      fetchMachineLocker.run({
        machine_name: machineNames[0],
      });
      setSelectedMachine(machineNames[0]);
    }
  }, []);

  const handleMachineSelection = async (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedMachine(event.target.value);
    await fetchMachineLocker.run({
      machine_name: selectedMachine,
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg p-6 bg-white rounded-lg shadow-md">
        <div>
          <label
            htmlFor="machine"
            className="block text-sm font-medium text-gray-300"
          >
            Select Machine
          </label>
          <select
            id="machine"
            name="machine"
            value={selectedMachine}
            onChange={handleMachineSelection}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-black"
          >
            {machineNames.map((name: string, index: number) => (
              <option key={index} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div>
          {fetchMachineLocker.data ? (
            <div className="mt-4">
              <div className="flex justify-between items-center  my-3">
                <h3 className="text-lg font-semibold text-slate-500">Locker</h3>
                <button
                  onClick={async () => {
                    fetchOpenAllLocker.run({
                      machine_name: selectedMachine,
                    });
                  }}
                  className="px-4 py-1 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  Open All
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {fetchMachineLocker.data?.map((item) => (
                  <div
                    key={item.locker_id}
                    className={`p-4 rounded-md flex justify-center ${
                      item.has_item ? "bg-green-300" : "bg-red-300"
                    }`}
                    onClick={async () => {
                      await fetchOpenSelectedLocker.run({
                        machine_name: selectedMachine,
                        machine_locker_id: item.id,
                      });
                    }}
                  >
                    <span className="text-black font-bold text-center">
                      {item.locker_id}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div></div>
          )}
        </div>

        {errorMessage && (
          <div className="text-red-500 text-sm mt-2">{errorMessage}</div>
        )}
      </div>
    </div>
  );
}
