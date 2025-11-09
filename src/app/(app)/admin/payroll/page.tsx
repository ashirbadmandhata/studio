
"use client"
import { DataTable } from "./components/data-table";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { Payroll } from "@/lib/types";
import { columns } from "./components/columns";

export default function PayrollPage() {
  const firestore = useFirestore();
  const payrollQuery = useMemoFirebase(() => collection(firestore, 'payrolls'), [firestore]);
  const { data: payrolls, isLoading } = useCollection<Payroll>(payrollQuery);

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 font-headline">Payroll Management</h1>
      <DataTable columns={columns} data={payrolls || []} />
    </div>
  );
}
