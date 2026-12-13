
import type { Due } from "../types/property";

export const currencyFormatter = new Intl.NumberFormat(
  "en-PH",
  {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
  },
);

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatDate(date: string): string {
  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsed);
}

export function getRemainingBalance(dues: Due[]): number {
  return dues
    .filter((due) => due.status !== "paid")
    .reduce((total, due) => total + due.amount, 0);
}

export function getTotalDues(dues: Due[]): number {
  return dues.reduce((total, due) => total + due.amount, 0);
}

export function getNextDueDate(dues: Due[]): string | null {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = dues
    .filter((due) => due.status !== "paid")
    .filter((due) => {
      const date = new Date(`${due.due_date}T00:00:00`);
      return !Number.isNaN(date.getTime()) && date >= today;
    })
    .sort((a, b) =>
      a.due_date.localeCompare(b.due_date),
    );

  return upcoming[0]?.due_date ?? null;
}
