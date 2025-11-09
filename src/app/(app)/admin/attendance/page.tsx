
"use client"
import { DataTable } from "./components/data-table";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { Attendance } from "@/lib/types";
import { columns } from "./components/columns";

export default function AttendancePage() {
  const firestore = useFirestore();
  const attendanceQuery = useMemoFirebase(() => collection(firestore, 'attendance'), [firestore]);
  const { data: attendances, isLoading } = useCollection<Attendance>(attendanceQuery);

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 font-headline">Attendance Management</h1>
      <DataTable columns={columns} data={attendances || []} />
    </div>
  );
}
