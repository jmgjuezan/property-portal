
import { CheckCircle2, XCircle, ShieldCheck } from "lucide-react";
import type {
  Inclusion,
  Exclusion,
} from "../types/property";

interface PanelProps {
  inclusions: Inclusion[];
  exclusions: Exclusion[];
}

export default function InclusionsExclusionsPanel({
  inclusions,
  exclusions,
}: PanelProps) {
  return (
    <section
      aria-label="Property agreement details"
      className="grid grid-cols-1 gap-5 lg:grid-cols-2"
    >
      <article className="overflow-hidden rounded-2xl border border-emerald-200 bg-white">
        <div className="flex items-center gap-3 border-b border-emerald-100 bg-emerald-50/70 p-5">
          <ShieldCheck className="text-emerald-600" size={22} />
          <div>
            <h3 className="font-semibold text-slate-900">
              Included
            </h3>
            <p className="text-xs text-slate-500">
              Services covered by your agreement
            </p>
          </div>
          <span className="ml-auto rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            {inclusions.length}
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {inclusions.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">
              No inclusions listed.
            </p>
          ) : (
            inclusions.map((item) => (
              <div key={item.id} className="flex gap-3 p-5">
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-emerald-600"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </article>

      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 p-5">
          <XCircle className="text-slate-500" size={22} />
          <div>
            <h3 className="font-semibold text-slate-900">
              Excluded
            </h3>
            <p className="text-xs text-slate-500">
              Items not covered by your agreement
            </p>
          </div>
          <span className="ml-auto rounded-full bg-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {exclusions.length}
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {exclusions.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">
              No exclusions listed.
            </p>
          ) : (
            exclusions.map((item) => (
              <div key={item.id} className="flex gap-3 p-5">
                <XCircle
                  size={19}
                  className="mt-0.5 shrink-0 text-slate-400"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">
                    {item.reason}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </article>
    </section>
  );
}
