
"use client"
import { DataTable } from "./components/data-table";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { addDoc, collection, doc, setDoc } from "firebase/firestore";
import { Attendance } from "@/lib/types";
import { getColumns } from "./components/columns";

export default function AttendancePage() {
  const firestore = useFirestore();
  const attendanceQuery = useMemoFirebase(() => collection(firestore, 'attendance'), [firestore]);
  const { data: attendances, isLoading } = useCollection<Attendance>(attendanceQuery);

  const handleAddAttendance = async (attendanceData: Omit<Attendance, 'id'>) => {
    try {
      await addDoc(collection(firestore, 'attendance'), attendanceData);
    } catch (error) {
      console.error("Error adding attendance record:", error);
    }
  };

  const handleUpdateAttendance = async (attendanceData: Attendance) => {
    try {
      const attendanceDocRef = doc(firestore, 'attendance', attendanceData.id);
      await setDoc(attendanceDocRef, attendanceData, { merge: true });
    } catch (error) {
      console.error("Error updating attendance record:", error);
    }
  };

  const columns = getColumns(handleUpdateAttendance);


  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 font-headline">Attendance Management</h1>
      <DataTable columns={columns} data={attendances || []} onAdd={handleAddAttendance} />
    </div>
  );
}
