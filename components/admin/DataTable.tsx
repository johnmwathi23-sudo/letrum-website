import { Button } from "../ui/Button";

interface DataTableProps {
  columns: string[];
  data: any[];
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
  title: string;
  onAdd?: () => void;
}

export const DataTable = ({ columns, data, onEdit, onDelete, title, onAdd }: DataTableProps) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        {onAdd && <Button size="sm" onClick={onAdd}>Add New</Button>}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 text-gray-500 text-sm">
              {columns.map((col, i) => <th key={i} className="py-3 px-4 capitalize">{col}</th>)}
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                {columns.map((col, j) => (
                  <td key={j} className="py-3 px-4">{item[col.toLowerCase()]}</td>
                ))}
                <td className="py-3 px-4 flex gap-2">
                  <button onClick={() => onEdit && onEdit(item)} className="text-blue-600 hover:text-blue-800 text-sm font-medium">Edit</button>
                  <button onClick={() => onDelete && onDelete(item)} className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
                <tr>
                    <td colSpan={columns.length + 1} className="py-8 text-center text-gray-500">No data found.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
