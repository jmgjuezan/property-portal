import { Building2, ShieldCheck, ReceiptText, FileText } from "lucide-react";

const features = [
  {
    icon: ReceiptText,
    title: "Dues and payments",
    description: "Keep track of upcoming dues and review your payment history.",
  },
  {
    icon: FileText,
    title: "Property agreement",
    description: "See the services and responsibilities included with your home.",
  },
  {
    icon: ShieldCheck,
    title: "Your private portal",
    description: "Your personalized link connects you to the right property records.",
  },
];

export default function CoverPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-56 -left-40 h-[34rem] w-[34rem] rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-7 sm:px-10 lg:px-12">
        <header className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-950 shadow-lg shadow-black/20">
            <Building2 size={23} strokeWidth={1.8} />
          </span>
          <div>
            <p className="font-semibold tracking-tight">Property Portal</p>
            <p className="text-xs text-slate-400">A better way to stay connected</p>
          </div>
        </header>

        <section className="grid flex-1 items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-20">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-blue-100">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              Your home, all in one place
            </div>
            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Welcome to your
              <span className="mt-2 block bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">property portal.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              A simple, secure place to check property dues, review payments, and understand what is included with your home.
            </p>
            <p className="mt-9 text-sm text-slate-400">Access is provided through your personalized link.</p>
          </div>

          <div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-3 shadow-2xl shadow-black/30 backdrop-blur-sm">
              <div className="rounded-2xl bg-slate-900/80 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-blue-200">Getting started</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight">Your portal is ready when you are.</h2>
                  </div>
                  <div className="hidden rounded-xl border border-white/10 bg-white/[0.06] p-3 sm:block">
                    <Building2 className="text-blue-200" size={22} strokeWidth={1.8} />
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-400">
                  To protect your property information, open the personalized portal link shared by your property manager.
                </p>
                <div className="mt-7 space-y-3">
                  {features.map(({ icon: Icon, title, description }, index) => (
                    <div key={title} className="flex gap-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-400/10 text-blue-200">
                        <Icon size={19} strokeWidth={1.8} />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-semibold tabular-nums text-slate-500">0{index + 1}</span>
                          <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
                        </div>
                        <p className="mt-1 text-xs leading-5 text-slate-400">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-slate-500">Need access? Contact your property manager for your portal link.</p>
          </div>
        </section>

        <footer className="flex flex-col gap-2 border-t border-white/10 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Property Portal</span>
          <span>Secure access to your property information</span>
        </footer>
      </div>
    </main>
  );
}
