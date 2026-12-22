import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import {
  AlertTriangle,
  Download,
  History,
  RefreshCw,
  Search,
  UserCheck,
} from "lucide-react";

const CATEGORIES = [
  "Student Admissions",
  "College Collaboration",
  "University Partnership",
  "Business Proposal",
  "Careers",
  "General Support",
  "Spam",
] as const;

const STAGES = [
  "New Lead",
  "Assigned",
  "Contact Attempted",
  "Contacted",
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
  "Deferred",
  "Lost",
  "Invalid or Spam",
] as const;

export default function AdmissionsCrmTab({ password }: { password: string }) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("Student Admissions");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [includeSynthetic, setIncludeSynthetic] = useState(false);
  const [selectedRef, setSelectedRef] = useState<string | null>(null);

  const utils = trpc.useUtils();
  const leadsQuery = trpc.crm.leads.list.useQuery({
    password,
    category: categoryFilter === "ALL" ? undefined : (categoryFilter as any),
    status: statusFilter === "ALL" ? undefined : (statusFilter as any),
    search: search.trim() || undefined,
    includeSynthetic,
  });

  const activitiesQuery = trpc.crm.leads.activities.useQuery(
    { password, referenceNumber: selectedRef || undefined },
    { enabled: Boolean(selectedRef) }
  );

  const updateMutation = trpc.crm.leads.update.useMutation({
    onSuccess: () => {
      toast.success("Lead updated.");
      utils.crm.leads.list.invalidate();
      if (selectedRef) utils.crm.leads.activities.invalidate();
    },
    onError: (e) => toast.error(e.message || "Update failed"),
  });

  const retryMutation = trpc.crm.leads.retryNotifications.useMutation({
    onSuccess: (res) => {
      toast.success(`Retried ${res.retried} pending notifications (${res.sent} sent).`);
      utils.crm.leads.list.invalidate();
    },
    onError: (e) => toast.error(e.message || "Retry failed"),
  });

  const exportCsvQuery = trpc.crm.leads.exportCsv.useQuery(
    { password, includeSynthetic },
    { enabled: false }
  );

  const handleExportCsv = async () => {
    const res = await exportCsvQuery.refetch();
    if (!res.data?.csv) {
      toast.error("No data to export.");
      return;
    }
    const blob = new Blob([res.data.csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nawins-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${res.data.count} leads.`);
  };

  const leads = leadsQuery.data ?? [];
  const nowMs = Date.now();
  const overdueCount = useMemo(
    () =>
      leads.filter(
        (l) =>
          l.nextFollowUp &&
          new Date(l.nextFollowUp).getTime() < nowMs &&
          !["Enrolled", "Revenue Received", "Lost", "Invalid or Spam"].includes(l.status)
      ).length,
    [leads, nowMs]
  );

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <Card className="p-5 border border-brand-hairline bg-white space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-primary flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-accent" /> Admissions CRM &amp; Lead Management
            </h2>
            <p className="text-xs text-muted-foreground">
              Student admissions leads are tracked separately from Careers, Partnerships, and Spam.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {overdueCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
                <AlertTriangle className="w-3.5 h-3.5" /> {overdueCount} Overdue Follow-ups
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => retryMutation.mutate({ password })}
              disabled={retryMutation.isPending}
              className="rounded-xl text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Retry Pending Alerts
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCsv}
              className="rounded-xl text-xs"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" /> Export CSV
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ref, name, phone..."
              className="pl-9 h-10 rounded-xl text-xs"
            />
          </div>
          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-10 rounded-xl border border-brand-hairline bg-white px-3 text-xs font-semibold text-primary"
          >
            <option value="ALL">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            aria-label="Filter by stage"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-xl border border-brand-hairline bg-white px-3 text-xs font-semibold text-primary"
          >
            <option value="ALL">All 20 Stages</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <label className="inline-flex items-center gap-2 text-xs text-muted-foreground px-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSynthetic}
              onChange={(e) => setIncludeSynthetic(e.target.checked)}
              className="rounded"
            />
            Show synthetic test records
          </label>
        </div>
      </Card>

      {/* Leads List */}
      {leadsQuery.isLoading ? (
        <p className="text-sm text-muted-foreground">Loading CRM leads...</p>
      ) : leads.length === 0 ? (
        <Card className="p-10 text-center border border-brand-hairline bg-white">
          <p className="text-sm font-semibold text-primary">No matching leads found</p>
          <p className="text-xs text-muted-foreground mt-1">
            Live student enquiries submitted on the website will appear here automatically.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {leads.map((lead) => {
            const isOverdue =
              lead.nextFollowUp &&
              new Date(lead.nextFollowUp).getTime() < nowMs &&
              !["Enrolled", "Revenue Received", "Lost", "Invalid or Spam"].includes(lead.status);

            return (
              <Card key={lead.id} className="p-5 border border-brand-hairline bg-white space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-accent bg-brand-subtle px-2.5 py-0.5 rounded-lg border border-brand-hairline">
                        {lead.referenceNumber}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {lead.category}
                      </span>
                      {lead.isSynthetic === 1 && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                          SYNTHETIC TEST
                        </span>
                      )}
                      {isOverdue && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-700">
                          OVERDUE FOLLOW-UP
                        </span>
                      )}
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                        Alert: {lead.notificationStatus}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-primary mt-1.5">
                      {lead.studentName} · <span className="text-sm font-normal text-muted-foreground">{lead.phone}</span>
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {lead.email || "No email"} · {lead.qualification || "Qualification N/A"} · Dest: {lead.preferredDestination || "Undecided"} · Source: {lead.leadSource || "Website"}
                      {lead.utmCampaign ? ` · Campaign: ${lead.utmCampaign}` : ""}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedRef(selectedRef === lead.referenceNumber ? null : lead.referenceNumber)
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline cursor-pointer"
                  >
                    <History className="w-3.5 h-3.5" /> Activity Log
                  </button>
                </div>

                {/* Inline Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 pt-2 border-t border-brand-hairline">
                  <select
                    aria-label={`Stage for ${lead.studentName}`}
                    value={lead.status}
                    onChange={(e) =>
                      updateMutation.mutate({
                        password,
                        id: lead.id,
                        status: e.target.value as any,
                      })
                    }
                    className="h-9 rounded-lg border border-brand-hairline px-2.5 text-xs font-semibold text-primary bg-white"
                  >
                    {STAGES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>

                  <Input
                    defaultValue={lead.assignedCounsellor || ""}
                    placeholder="Assign counsellor..."
                    onBlur={(e) => {
                      const val = e.target.value.trim();
                      if (val !== (lead.assignedCounsellor || "")) {
                        updateMutation.mutate({
                          password,
                          id: lead.id,
                          assignedCounsellor: val || null,
                        });
                      }
                    }}
                    className="h-9 rounded-lg text-xs"
                  />

                  <Input
                    type="datetime-local"
                    defaultValue={lead.nextFollowUp ? lead.nextFollowUp.slice(0, 16) : ""}
                    onBlur={(e) => {
                      const val = e.target.value;
                      if (val) {
                        updateMutation.mutate({
                          password,
                          id: lead.id,
                          nextFollowUp: new Date(val).toISOString(),
                        });
                      }
                    }}
                    className="h-9 rounded-lg text-xs"
                  />

                  <Input
                    defaultValue={lead.lostReason || ""}
                    placeholder="Lost reason (if Lost)..."
                    onBlur={(e) => {
                      const val = e.target.value.trim();
                      if (val !== (lead.lostReason || "")) {
                        updateMutation.mutate({
                          password,
                          id: lead.id,
                          lostReason: val || null,
                        });
                      }
                    }}
                    className="h-9 rounded-lg text-xs"
                  />
                </div>

                {selectedRef === lead.referenceNumber && (
                  <div className="rounded-xl bg-[#F7F9FB] border border-brand-hairline p-3.5 space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      Audit History — {lead.referenceNumber}
                    </p>
                    {(activitiesQuery.data ?? []).map((act) => (
                      <div key={act.id} className="text-xs text-muted-foreground flex justify-between gap-2">
                        <span>
                          <strong className="text-primary">{act.action}</strong>
                          {act.details ? ` — ${act.details}` : ""}
                        </span>
                        <span className="shrink-0 text-[10px]">
                          {new Date(act.createdAt).toLocaleString("en-IN")}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
