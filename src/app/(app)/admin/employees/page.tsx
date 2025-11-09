"use client"
import { columns } from "./components/columns";
import { DataTable } from "./components/data-table";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { Employee } from "@/lib/types";

export default function EmployeesPage() {
  const firestore = useFirestore();
  const employeesQuery = useMemoFirebase(() => collection(firestore, 'users'), [firestore]);
  const { data: employees, isLoading } = useCollection<Employee>(employeesQuery);

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 font-headline">Employee Management</h1>
      <DataTable columns={columns} data={employees || []} />
    </div>
  );
}
