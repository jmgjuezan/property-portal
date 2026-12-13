
import { ArrowUpRight, ReceiptText } from "lucide-react";
import type { Due } from "../types/property";
import { formatCurrency, formatDate } from "../lib/utils";

interface DuesTableProps {
  dues: Due[];
  onPay: (due: Due) => void;
}

const statusStyles = {
  paid: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  overdue: "bg-red-50 text-red-700 ring-red-600/20",
} as const;

export default function DuesTable({ dues, onPay }: DuesTableProps) {
  if (dues.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <ReceiptText size={36} className="text-slate-300" />
        <p className="mt-3 font-semibold text-slate-700">
          No dues found
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Your property dues will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[650px] text-left text-sm">
        <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-4 font-semibold">Description</th>
            <th className="px-5 py-4 font-semibold">Due date</th>
            <th className="px-5 py-4 font-semibold">Amount</th>
            <th className="px-5 py-4 font-semibold">Status</th>
            <th className="px-5 py-4 text-right font-semibold">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {dues.map((due) => (
            <tr key={due.id} className="hover:bg-slate-50/70">
              <td className="px-5 py-4 font-medium text-slate-800">
                {due.title}
              </td>

              <td className="px-5 py-4 text-slate-600">
                {formatDate(due.due_date)}
              </td>

              <td className="px-5 py-4 font-semibold text-slate-900 tabular-nums">
                {formatCurrency(due.amount)}
              </td>

              <td className="px-5 py-4">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${statusStyles[due.status]}`}
                >
                  {due.status}
                </span>
              </td>

              <td className="px-5 py-4 text-right">
                {due.status !== "paid" ? (
                  <button
                    type="button"
                    onClick={() => onPay(due)}
                    aria-label={`Record payment for ${due.title}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Record payment
                    <ArrowUpRight size={14} />
                  </button>
                ) : (
                  <span className="text-xs font-medium text-emerald-700">Completed</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
