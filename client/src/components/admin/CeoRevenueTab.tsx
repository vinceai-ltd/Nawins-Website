import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { BarChart3, IndianRupee, PlusCircle, Target, TrendingUp } from "lucide-react";

type DateRangeKey = "today" | "7d" | "30d" | "90d" | "6m" | "ytd" | "custom";

function startDateForRange(range: DateRangeKey, customStart: string): number {
  const now = new Date();
  switch (range) {
    case "today":
      return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    case "7d":
      return Date.now() - 7 * 86400_000;
    case "30d":
      return Date.now() - 30 * 86400_000;
    case "90d":
      return Date.now() - 90 * 86400_000;
    case "6m":
      return Date.now() - 180 * 86400_000;
    case "ytd":
      return new Date(now.getFullYear(), 0, 1).getTime();
    case "custom":
      return customStart ? new Date(customStart).getTime() : 0;
  }
}

export default function CeoRevenueTab({ password }: { password: string }) {
  const [range, setRange] = useState<DateRangeKey>("30d");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [includeSynthetic, setIncludeSynthetic] = useState(false);

  const [revForm, setRevForm] = useState({
    universityName: "",
    studentReference: "",
    intake: "September 2027",
    expectedCommission: "",
    currency: "INR",
    receivedAmount: "",
    refundsOrClawbacks: "0",
    notes: "",
  });

  const utils = trpc.useUtils();
  const leadsQuery = trpc.crm.leads.list.useQuery({
    password,
    category: "Student Admissions",
    includeSynthetic,
  });
  const revenueQuery = trpc.revenue.list.useQuery({ password, includeSynthetic });
  const targetsQuery = trpc.revenue.targets.get.useQuery({ password });

  const createRevenue = trpc.revenue.create.useMutation({
    onSuccess: () => {
      toast.success("Revenue record saved.");
      setRevForm({
        universityName: "",
        studentReference: "",
        intake: "September 2027",
        expectedCommission: "",
        currency: "INR",
        receivedAmount: "",
        refundsOrClawbacks: "0",
        notes: "",
      });
      utils.revenue.list.invalidate();
    },
    onError: (e) => toast.error(e.message || "Failed to save revenue record"),
  });

  const updateTargets = trpc.revenue.targets.update.useMutation({
    onSuccess: () => {
      toast.success("Business targets updated.");
      utils.revenue.targets.get.invalidate();
    },
    onError: (e) => toast.error(e.message || "Failed to update targets"),
  });

  const allLeads = leadsQuery.data ?? [];
  const allRevenue = revenueQuery.data ?? [];
  const targets = targetsQuery.data;

  const startMs = startDateForRange(range, customStart);
  const endMs = range === "custom" && customEnd ? new Date(customEnd).getTime() + 86400_000 : Date.now() + 86400_000;

  const leads = useMemo(
    () =>
      allLeads.filter((l) => {
        const t = new Date(l.createdAt).getTime();
        return t >= startMs && t <= endMs;
      }),
    [allLeads, startMs, endMs]
  );

  const revenue = useMemo(
    () =>
      allRevenue.filter((r) => {
        const t = new Date(r.createdAt).getTime();
        return t >= startMs && t <= endMs;
      }),
    [allRevenue, startMs, endMs]
  );

  const nowMs = Date.now();
  const todayStart = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()).getTime();
  const weekStart = nowMs - 7 * 86400_000;
  const monthStart = nowMs - 30 * 86400_000;

  const metrics = useMemo(() => {
    const qualifiedStages = new Set([
      "Qualified",
      "Counselling Booked",
      "Counselling Completed",
      "Documents Pending",
      "Application Started",
      "Application Submitted",
      "Offer Received",
      "Deposit Paid",
      "Visa Applied",
      "Visa Approved",
      "Enrolled",
      "Commission Pending",
      "Revenue Received",
    ]);
    const applicationStages = new Set([
      "Application Submitted",
      "Offer Received",
      "Deposit Paid",
      "Visa Applied",
      "Visa Approved",
      "Enrolled",
      "Commission Pending",
      "Revenue Received",
    ]);
    const offerStages = new Set([
      "Offer Received",
      "Deposit Paid",
      "Visa Applied",
      "Visa Approved",
      "Enrolled",
      "Commission Pending",
      "Revenue Received",
    ]);
    const enrolledStages = new Set(["Enrolled", "Commission Pending", "Revenue Received"]);

    const qualified = leads.filter((l) => qualifiedStages.has(l.status)).length;
    const counselling = leads.filter((l) =>
      ["Counselling Booked", "Counselling Completed"].includes(l.status)
    ).length;
    const applications = leads.filter((l) => applicationStages.has(l.status)).length;
    const offers = leads.filter((l) => offerStages.has(l.status)).length;
    const enrolled = leads.filter((l) => enrolledStages.has(l.status)).length;
    const unassigned = leads.filter((l) => !l.assignedCounsellor).length;
    const overdue = leads.filter(
      (l) =>
        l.nextFollowUp &&
        new Date(l.nextFollowUp).getTime() < nowMs &&
        !["Enrolled", "Revenue Received", "Lost", "Invalid or Spam"].includes(l.status)
    ).length;

    const expectedTotal = revenue.reduce((acc, r) => acc + r.expectedCommission, 0);
    const receivedTotal = revenue.reduce((acc, r) => acc + r.receivedAmount, 0);
    const clawbacksTotal = revenue.reduce((acc, r) => acc + r.refundsOrClawbacks, 0);
    const netCollected = Math.max(0, receivedTotal - clawbacksTotal);
    const pendingCommissions = Math.max(0, expectedTotal - receivedTotal);

    return {
      total: leads.length,
      today: allLeads.filter((l) => new Date(l.createdAt).getTime() >= todayStart).length,
      thisWeek: allLeads.filter((l) => new Date(l.createdAt).getTime() >= weekStart).length,
      thisMonth: allLeads.filter((l) => new Date(l.createdAt).getTime() >= monthStart).length,
      qualified,
      counselling,
      applications,
      offers,
      enrolled,
      unassigned,
      overdue,
      conversionRate: leads.length ? ((enrolled / leads.length) * 100).toFixed(1) : "0.0",
      expectedTotal,
      pendingCommissions,
      receivedTotal,
      netCollected,
    };
  }, [leads, allLeads, revenue, nowMs, todayStart, weekStart, monthStart]);

  const groupCounts = (getter: (l: (typeof leads)[number]) => string) => {
    const map = new Map<string, number>();
    for (const l of leads) {
      const k = getter(l) || "Unspecified";
      map.set(k, (map.get(k) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  };

  return (
    <div className="space-y-6">
      {/* Header & Date Filter */}
      <Card className="p-5 border border-brand-hairline bg-white space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-primary flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-accent" /> CEO Revenue &amp; Acquisition Dashboard
            </h2>
            <p className="text-xs text-muted-foreground">
              Real pipeline counts only — expected commissions and cash received are tracked separately.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={includeSynthetic}
              onChange={(e) => setIncludeSynthetic(e.target.checked)}
            />
            Include synthetic test data
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ["today", "Today"],
              ["7d", "Last 7 days"],
              ["30d", "Last 30 days"],
              ["90d", "Last 90 days"],
              ["6m", "Last 6 months"],
              ["ytd", "Year to date"],
              ["custom", "Custom range"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setRange(k)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                range === k
                  ? "bg-primary text-white"
                  : "bg-[#F7F9FB] text-primary border border-brand-hairline hover:border-accent"
              }`}
            >
              {label}
            </button>
          ))}
          {range === "custom" && (
            <div className="flex items-center gap-2 ml-2">
              <Input type="date" value={customStart} onChange={(e) => setCustomStart(e.target.value)} className="h-8 text-xs w-36" />
              <span className="text-xs text-muted-foreground">to</span>
              <Input type="date" value={customEnd} onChange={(e) => setCustomEnd(e.target.value)} className="h-8 text-xs w-36" />
            </div>
          )}
        </div>
      </Card>

      {/* Pipeline KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        {[
          { label: "Total Enquiries", val: metrics.total },
          { label: "New Today", val: metrics.today },
          { label: "This Week", val: metrics.thisWeek },
          { label: "This Month", val: metrics.thisMonth },
          { label: "Qualified Leads", val: metrics.qualified },
          { label: "Unassigned", val: metrics.unassigned },
          { label: "Overdue Follow-ups", val: metrics.overdue },
          { label: "Counselling", val: metrics.counselling },
          { label: "Applications", val: metrics.applications },
          { label: "Offers Received", val: metrics.offers },
          { label: "Enrolments", val: metrics.enrolled },
          { label: "Enrolment Rate", val: `${metrics.conversionRate}%` },
        ].map((kpi) => (
          <Card key={kpi.label} className="p-4 border border-brand-hairline bg-white">
            <p className="text-[11px] font-semibold text-muted-foreground">{kpi.label}</p>
            <p className="text-2xl font-extrabold text-primary mt-1">{kpi.val}</p>
          </Card>
        ))}
      </div>

      {/* Revenue KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 border border-brand-hairline bg-white">
          <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-accent" /> Expected Commissions (Pipeline)
          </p>
          <p className="text-2xl font-extrabold text-primary mt-1">
            ₹{metrics.expectedTotal.toLocaleString("en-IN")}
          </p>
        </Card>
        <Card className="p-5 border border-brand-hairline bg-white">
          <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
            <IndianRupee className="w-4 h-4 text-amber-600" /> Pending Commissions
          </p>
          <p className="text-2xl font-extrabold text-amber-700 mt-1">
            ₹{metrics.pendingCommissions.toLocaleString("en-IN")}
          </p>
        </Card>
        <Card className="p-5 border border-emerald-200 bg-emerald-50/60">
          <p className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
            <IndianRupee className="w-4 h-4 text-emerald-700" /> Net Collected Revenue (Cash Received)
          </p>
          <p className="text-2xl font-extrabold text-emerald-900 mt-1">
            ₹{metrics.netCollected.toLocaleString("en-IN")}
          </p>
        </Card>
      </div>

      {/* Attribution & Performance Breakdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "By Lead Source", rows: groupCounts((l) => l.leadSource || "Website") },
          { title: "By Destination", rows: groupCounts((l) => l.preferredDestination || "Undecided") },
          { title: "By Counsellor", rows: groupCounts((l) => l.assignedCounsellor || "Unassigned") },
          {
            title: "Lost Lead Reasons",
            rows: groupCounts((l) => (l.status === "Lost" ? l.lostReason || "No reason logged" : "")).filter(
              ([k]) => k !== ""
            ),
          },
        ].map((block) => (
          <Card key={block.title} className="p-4 border border-brand-hairline bg-white">
            <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">{block.title}</h3>
            {block.rows.length === 0 ? (
              <p className="text-xs text-muted-foreground">No records in selected range.</p>
            ) : (
              <ul className="space-y-1.5 text-xs">
                {block.rows.slice(0, 6).map(([k, count]) => (
                  <li key={k} className="flex justify-between">
                    <span className="text-muted-foreground truncate pr-2">{k}</span>
                    <span className="font-bold text-primary">{count}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        ))}
      </div>

      {/* Record Commission / Cash Received */}
      <Card className="p-5 border border-brand-hairline bg-white space-y-4">
        <h3 className="text-sm font-bold text-primary flex items-center gap-2">
          <PlusCircle className="w-4 h-4 text-accent" /> Log Commission / Revenue Record
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <Input
            placeholder="University name *"
            value={revForm.universityName}
            onChange={(e) => setRevForm((p) => ({ ...p, universityName: e.target.value }))}
            className="h-9 text-xs"
          />
          <Input
            placeholder="Student Reference (e.g. NAW-ENQ-...) *"
            value={revForm.studentReference}
            onChange={(e) => setRevForm((p) => ({ ...p, studentReference: e.target.value }))}
            className="h-9 text-xs"
          />
          <Input
            placeholder="Intake (e.g. September 2027)"
            value={revForm.intake}
            onChange={(e) => setRevForm((p) => ({ ...p, intake: e.target.value }))}
            className="h-9 text-xs"
          />
          <Input
            type="number"
            placeholder="Expected Commission (INR)"
            value={revForm.expectedCommission}
            onChange={(e) => setRevForm((p) => ({ ...p, expectedCommission: e.target.value }))}
            className="h-9 text-xs"
          />
          <Input
            type="number"
            placeholder="Received Amount (INR)"
            value={revForm.receivedAmount}
            onChange={(e) => setRevForm((p) => ({ ...p, receivedAmount: e.target.value }))}
            className="h-9 text-xs"
          />
          <Input
            type="number"
            placeholder="Refunds / Clawbacks"
            value={revForm.refundsOrClawbacks}
            onChange={(e) => setRevForm((p) => ({ ...p, refundsOrClawbacks: e.target.value }))}
            className="h-9 text-xs"
          />
          <Input
            placeholder="Notes"
            value={revForm.notes}
            onChange={(e) => setRevForm((p) => ({ ...p, notes: e.target.value }))}
            className="h-9 text-xs"
          />
          <Button
            size="sm"
            disabled={createRevenue.isPending || !revForm.universityName || !revForm.studentReference}
            onClick={() =>
              createRevenue.mutate({
                password,
                universityName: revForm.universityName,
                studentReference: revForm.studentReference,
                intake: revForm.intake,
                expectedCommission: Number(revForm.expectedCommission) || 0,
                currency: revForm.currency,
                receivedAmount: Number(revForm.receivedAmount) || 0,
                refundsOrClawbacks: Number(revForm.refundsOrClawbacks) || 0,
                notes: revForm.notes || undefined,
              })
            }
            className="h-9 rounded-lg bg-accent hover:bg-[#0C6B6E] text-white text-xs font-bold"
          >
            Save Revenue Record
          </Button>
        </div>
      </Card>

      {/* Configurable Business Targets */}
      {targets && (
        <Card className="p-5 border border-brand-hairline bg-white space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-primary flex items-center gap-2">
              <Target className="w-4 h-4 text-accent" /> Configurable Business Pipeline Targets (Not Actuals)
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              { label: "30-Day Enquiries (Min)", key: "day30EnquiriesMin", val: targets.day30EnquiriesMin },
              { label: "60-Day Enquiries (Min)", key: "day60EnquiriesMin", val: targets.day60EnquiriesMin },
              { label: "90-Day Enquiries Target", key: "day90Enquiries", val: targets.day90Enquiries },
              { label: "90-Day Enrolments Target", key: "day90Enrolments", val: targets.day90Enrolments },
            ].map((t) => (
              <div key={t.key} className="rounded-xl bg-[#F7F9FB] border border-brand-hairline p-3">
                <p className="text-[11px] text-muted-foreground mb-1">{t.label}</p>
                <Input
                  type="number"
                  defaultValue={t.val}
                  onBlur={(e) => {
                    const num = Number(e.target.value);
                    if (Number.isFinite(num) && num !== t.val) {
                      updateTargets.mutate({ password, [t.key]: num } as any);
                    }
                  }}
                  className="h-8 text-xs font-bold bg-white"
                />
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
