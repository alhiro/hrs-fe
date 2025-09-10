"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

interface Leave {
  id: number;
  startDate: string;
  endDate: string;
  days: number;
  leaveType: string;
  reason: string;
}

interface Employee {
  id: number;
  name: string;
  email: string;
  leave: Leave[];
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchData = async () => {
      try {
        const res = await api.get("/employees/list");
        setEmployees(res.data);
      } catch (err) {
        console.error(err);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [router]);

  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Daftar Pegawai & Cuti</h1>
      <div className="space-y-4">
        {employees.map((emp) => (
          <div key={emp.id} className="border rounded p-4 shadow-sm bg-white">
            <h2 className="text-xl font-semibold">{emp.name}</h2>
            <p className="text-gray-600">{emp.email}</p>
            <h3 className="mt-3 font-bold">Cuti:</h3>
            {emp.leave?.length === 0 ? (
              <p className="text-sm text-gray-500">Belum ada cuti</p>
            ) : (
              <ul className="list-disc pl-5">
                {emp.leave?.map((leave) => (
                  <li key={leave.id} className="mb-1">
                    <span className="font-semibold">{leave.leaveType}</span> <br></br>
                    {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()} ({leave.days}{" "}
                    hari) <br />
                    <span className="text-gray-600 italic">
                      Alasan: {leave.reason}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
