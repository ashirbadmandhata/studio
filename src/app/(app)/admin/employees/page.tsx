import { employees } from "@/lib/placeholder-data";
import { columns } from "./components/columns";
import { DataTable } from "./components/data-table";

export default function EmployeesPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 font-headline">Employee Management</h1>
      <DataTable columns={columns} data={employees} />
    </div>
  );
}
