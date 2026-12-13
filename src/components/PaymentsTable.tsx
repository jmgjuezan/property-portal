
import { useMemo, useState } from "react";
import { Search, CreditCard } from "lucide-react";
import type { Payment } from "../types/property";
import { formatCurrency, formatDate } from "../lib/utils";

interface PaymentsTableProps {
  payments: Payment[];
}

export default function PaymentsTable({
  payments,
}: PaymentsTableProps) {
  const [search, setSearch] = useState("");
  const [method, setMethod] = useState("all");

  const methods = useMemo(
    () => [...new Set(payments.map((p) => p.method))],
    [payments],
  );

  const filtered = useMemo(() => {
    return payments.filter((payment) => {
      const matchesSearch = [
        payment.reference_no,
        payment.method,
        payment.id,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesMethod =
        method === "all" || payment.method === method;

      return matchesSearch && matchesMethod;
    });
  }, [payments, search, method]);

  return (
    <div>
      <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            aria-label="Search payment history"
            placeholder="Search reference number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <select
          aria-label="Filter by payment method"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
        >
          <option value="all">All methods</option>
          {methods.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center">
          <CreditCard
            size={36}
            className="mx-auto text-slate-300"
          />
          <p className="mt-3 font-semibold text-slate-700">
            No payments found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try changing your search or filter.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">Payment date</th>
                <th className="px-5 py-4">Reference number</th>
                <th className="px-5 py-4">Method</th>
                <th className="px-5 py-4 text-right">Amount</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filtered.map((payment) => (
                <tr key={payment.id}>
                  <td className="px-5 py-4 text-slate-600">
                    {formatDate(payment.date)}
                  </td>
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {payment.reference_no}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {payment.method}
                  </td>
                  <td className="px-5 py-4 text-right font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(payment.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
