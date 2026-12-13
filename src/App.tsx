
import { useState } from "react";
import {
  Building2,
  LayoutDashboard,
  Receipt,
  CreditCard,
  Menu,
  RefreshCw,
  LogOut,
  CalendarDays,
  X,
} from "lucide-react";

import SummaryCards from "./components/SummaryCards";
import DuesTable from "./components/DuesTable";
import PaymentsTable from "./components/PaymentsTable";
import InclusionsExclusionsPanel from "./components/InclusionsExclusionsPanel";

import {
  useDues,
  usePayments,
  useInclusions,
  useExclusions,
  useCreatePayment,
} from "./hooks/usePropertyData";

import type { Due, PaymentRequest } from "./types/property";
import { formatCurrency } from "./lib/utils";

type Tab = "dues" | "payments";

function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-4 p-5" aria-label="Loading">
      <div className="h-5 w-1/3 rounded bg-slate-200" />
      <div className="h-12 rounded-lg bg-slate-100" />
      <div className="h-12 rounded-lg bg-slate-100" />
      <div className="h-12 rounded-lg bg-slate-100" />
    </div>
  );
}

interface ErrorBannerProps {
  message: string;
  onRetry: () => void;
}

function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-sm text-red-800">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-2 self-start rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
      >
        <RefreshCw size={15} />
        Retry
      </button>
    </div>
  );
}

interface PaymentDialogProps {
  due: Due;
  loading: boolean;
  onClose: () => void;
  onSubmit: (payload: PaymentRequest) => void;
  error: string | null;
}

function PaymentDialog({
  due,
  loading,
  onClose,
  onSubmit,
  error,
}: PaymentDialogProps) {
  const [amount, setAmount] = useState(String(due.amount));
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [method, setMethod] = useState("Bank Transfer");
  const [reference, setReference] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0 || numericAmount > due.amount || !date || !method.trim() || !reference.trim()) return;
    onSubmit({ amount: numericAmount, date, method, reference_no: reference.trim() });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2
              id="payment-title"
              className="text-lg font-bold text-slate-900"
            >
              Record Payment
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {due.title}
            </p>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={onClose}
            aria-label="Close payment dialog"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-5 rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Outstanding due</p>
          <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">{formatCurrency(due.amount)}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label htmlFor="payment-amount" className="mb-1.5 block text-sm font-medium text-slate-700">Payment amount</label><input id="payment-amount" type="number" min="0.01" max={due.amount} step="0.01" required value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" /></div>
          <div><label htmlFor="payment-date" className="mb-1.5 block text-sm font-medium text-slate-700">Payment date</label><input id="payment-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500" /></div>
          <div><label htmlFor="payment-method" className="mb-1.5 block text-sm font-medium text-slate-700">Payment method</label><select id="payment-method" value={method} onChange={(e) => setMethod(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-blue-500"><option>Bank Transfer</option><option>GCash</option><option>Maya</option><option>Cash</option><option>Check</option><option>Other</option></select></div>
          <div><label htmlFor="payment-reference" className="mb-1.5 block text-sm font-medium text-slate-700">Reference number</label><input id="payment-reference" required value={reference} onChange={(e) => setReference(e.target.value)} placeholder="Enter transaction reference" className="w-full rounded-lg border border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500" /></div>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <div className="flex gap-3 pt-2"><button type="button" disabled={loading} onClick={onClose} className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button><button type="submit" disabled={loading} className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-50">{loading ? "Saving..." : "Save payment"}</button></div>
        </form>
      </section>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("dues");
  const [selectedDue, setSelectedDue] = useState<Due | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const duesQuery = useDues();
  const paymentsQuery = usePayments();
  const inclusionsQuery = useInclusions();
  const exclusionsQuery = useExclusions();
  const paymentMutation = useCreatePayment();

  const dues = duesQuery.data ?? [];
  const payments = paymentsQuery.data ?? [];
  const inclusions = inclusionsQuery.data ?? [];
  const exclusions = exclusionsQuery.data ?? [];

  async function handlePayment(payload: PaymentRequest) {
    if (!selectedDue) return;
    setPaymentError(null);
    try {
      await paymentMutation.mutateAsync(payload);
      setSelectedDue(null);
    } catch (error: unknown) {
      setPaymentError(error instanceof Error ? error.message : "Unable to record payment.");
    }
  }

  const retryAll = () => {
    void Promise.all([
      duesQuery.refetch(),
      paymentsQuery.refetch(),
      inclusionsQuery.refetch(),
      exclusionsQuery.refetch(),
    ]);
  };

  const navItems = [
    {
      label: "Overview",
      icon: LayoutDashboard,
      active: true,
    },
    {
      label: "Dues & Payments",
      icon: Receipt,
      active: false,
    },
    {
      label: "Agreement",
      icon: CreditCard,
      active: false,
    },
  ];

  const hasErrors =
    duesQuery.isError ||
    paymentsQuery.isError ||
    inclusionsQuery.isError ||
    exclusionsQuery.isError;

  const isInitialLoading =
    duesQuery.isLoading ||
    paymentsQuery.isLoading ||
    inclusionsQuery.isLoading ||
    exclusionsQuery.isLoading;

  return (
    <div className="min-h-screen bg-slate-50">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="rounded-xl bg-slate-900 p-2.5 text-white">
            <Building2 size={22} />
          </div>
          <div>
            <h1 className="font-bold text-slate-900">
              Property Portal
            </h1>
            <p className="text-xs text-slate-500">
              Dashboard
            </p>
          </div>
        </div>

        <nav
          aria-label="Main navigation"
          className="flex-1 space-y-2 p-4"
        >
          <p className="px-3 pb-2 pt-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          {navItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (index === 1) setTab("dues");
                  if (index === 2) {
                    document.getElementById("agreement")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }
                  if (index === 0) {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                  setMobileOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  item.active
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">
              Property Account
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Financial overview
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2 px-2 text-xs text-slate-400">
            <LogOut size={15} />
            Property Portal
          </div>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Dashboard
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                Your property financial overview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2">
            <CalendarDays size={15} className="text-slate-500" />
            <span className="text-xs font-medium text-slate-600">
              {new Intl.DateTimeFormat("en-PH", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }).format(new Date())}
            </span>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] space-y-8 p-4 sm:p-8">
          <section>
            <div className="mb-6">
              <p className="text-sm font-medium text-blue-600">
                PROPERTY OVERVIEW
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                Welcome to your dashboard
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Monitor your property dues, payments, and agreement.
              </p>
            </div>

            {isInitialLoading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="h-32 animate-pulse rounded-2xl border border-slate-200 bg-white"
                  />
                ))}
              </div>
            ) : duesQuery.isError || paymentsQuery.isError ? (
              <ErrorBanner
                message="Unable to load your financial summary."
                onRetry={retryAll}
              />
            ) : (
              <SummaryCards dues={dues} payments={payments} />
            )}
          </section>

          {hasErrors && (
            <ErrorBanner
              message="Some property information could not be loaded. Other sections may still be available."
              onRetry={retryAll}
            />
          )}

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Financial Activity
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Manage outstanding dues and payment records.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Financial activity"
                className="flex rounded-xl bg-slate-100 p-1"
              >
                <button
                  role="tab"
                  id="dues-tab"
                  aria-selected={tab === "dues"}
                  aria-controls="financial-panel"
                  type="button"
                  onClick={() => setTab("dues")}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                    tab === "dues"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  Dues
                </button>

                <button
                  role="tab"
                  id="payments-tab"
                  aria-selected={tab === "payments"}
                  aria-controls="financial-panel"
                  type="button"
                  onClick={() => setTab("payments")}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                    tab === "payments"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  Payments
                </button>
              </div>
            </div>

            <div
              id="financial-panel"
              role="tabpanel"
              aria-labelledby={tab === "dues" ? "dues-tab" : "payments-tab"}
            >
              {tab === "dues" ? (
                duesQuery.isLoading ? (
                  <LoadingSkeleton />
                ) : duesQuery.isError ? (
                  <div className="p-5">
                    <ErrorBanner
                      message="Unable to load dues."
                      onRetry={() => void duesQuery.refetch()}
                    />
                  </div>
                ) : (
                  <DuesTable dues={dues} onPay={setSelectedDue} />
                )
              ) : paymentsQuery.isLoading ? (
                <LoadingSkeleton />
              ) : paymentsQuery.isError ? (
                <div className="p-5">
                  <ErrorBanner
                    message="Unable to load payment history."
                    onRetry={() => void paymentsQuery.refetch()}
                  />
                </div>
              ) : (
                <PaymentsTable payments={payments} />
              )}
            </div>
          </section>

          <section id="agreement" className="space-y-5">
            <div>
              <p className="text-sm font-medium text-blue-600">
                PROPERTY AGREEMENT
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                Inclusions & Exclusions
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Review the services and responsibilities covered by your agreement.
              </p>
            </div>

            {inclusionsQuery.isLoading || exclusionsQuery.isLoading ? (
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
                <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
              </div>
            ) : (
              <InclusionsExclusionsPanel
                inclusions={inclusions}
                exclusions={exclusions}
              />
            )}

            {inclusionsQuery.isError && (
              <ErrorBanner
                message="Unable to load inclusions."
                onRetry={() => void inclusionsQuery.refetch()}
              />
            )}

            {exclusionsQuery.isError && (
              <ErrorBanner
                message="Unable to load exclusions."
                onRetry={() => void exclusionsQuery.refetch()}
              />
            )}
          </section>

          <footer className="border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
            Property Management Portal · Financial Records
          </footer>
        </main>
      </div>

      {selectedDue && (
        <PaymentDialog
          due={selectedDue}
          loading={paymentMutation.isPending}
          error={paymentError}
          onClose={() => {
            if (!paymentMutation.isPending) {
              setSelectedDue(null);
              setPaymentError(null);
            }
          }}
          onSubmit={(payload) => void handlePayment(payload)}
        />
      )}
    </div>
  );
}
