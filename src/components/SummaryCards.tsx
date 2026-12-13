
import {
  Wallet,
  CircleDollarSign,
  Receipt,
  CalendarDays,
} from "lucide-react";

import type { Due, Payment } from "../types/property";
import {
  formatCurrency,
  formatDate,
  getNextDueDate,
  getRemainingBalance,
  getTotalDues,
} from "../lib/utils";

interface SummaryCardsProps {
  dues: Due[];
  payments: Payment[];
}

export default function SummaryCards({
  dues,
  payments,
}: SummaryCardsProps) {
  const totalDues = getTotalDues(dues);

  const totalPaid = payments.reduce(
    (sum, payment) => sum + payment.amount,
    0,
  );

  const balance = getRemainingBalance(dues);
  const nextDue = getNextDueDate(dues);

  const cards = [
    {
      label: "Total Dues",
      value: formatCurrency(totalDues),
      icon: Receipt,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Total Paid",
      value: formatCurrency(totalPaid),
      icon: CircleDollarSign,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Remaining Balance",
      value: formatCurrency(balance),
      icon: Wallet,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Next Due Date",
      value: nextDue ? formatDate(nextDue) : "No upcoming dues",
      icon: CalendarDays,
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
  ];

  return (
    <section
      aria-label="Financial summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <article
            key={card.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                {card.label}
              </p>
              <div className={`rounded-xl p-2.5 ${card.bg}`}>
                <Icon
                  size={20}
                  className={card.color}
                  aria-hidden="true"
                />
              </div>
            </div>

            <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
              {card.value}
            </p>
          </article>
        );
      })}
    </section>
  );
}
