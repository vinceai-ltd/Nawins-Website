import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Building2,
  UserPlus,
  CheckCircle2,
  Copy,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Send,
} from "lucide-react";

export default function PartnerLeadPage() {
  const searchParams = new URLSearchParams(window.location.search);
  const initialAgentId = searchParams.get("agentId") || "";

  const [agentId, setAgentId] = useState(initialAgentId);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destinationCountry, setDestinationCountry] = useState("UK");
  const [targetProgram, setTargetProgram] = useState("");
  const [targetIntake, setTargetIntake] = useState("Sep 2026");
  const [notes, setNotes] = useState("");
  const [submittedLead, setSubmittedLead] = useState<{
    studentCode: string;
    studentName: string;
    agencyName: string;
  } | null>(null);

  const submitMutation = trpc.clientManager.submitPartnerLead.useMutation({
    onSuccess: (data) => {
      setSubmittedLead({
        studentCode: data.studentCode,
        studentName: fullName,
        agencyName: data.agencyName,
      });
      toast.success(`Student lead submitted: ${data.studentCode}`);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to submit lead");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentId.trim()) {
      toast.error("Partner Agent ID is required");
      return;
    }
    submitMutation.mutate({
      agentId: agentId.trim().toUpperCase(),
      fullName,
      email,
      phone,
      destinationCountry,
      targetProgram: targetProgram || undefined,
      targetIntake,
      notes: notes || undefined,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/20 to-white pt-24 pb-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-brand-blue font-semibold text-xs uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" /> B2B Partner Portal
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight">
            Submit Student Lead
          </h1>
          <p className="text-slate-600 max-w-lg mx-auto text-sm sm:text-base">
            Submit student applications directly under your partner agency. Fast-track university admissions and track commissions seamlessly.
          </p>
        </div>

        {submittedLead ? (
          <Card className="p-8 text-center space-y-6 bg-white border border-slate-200 shadow-md rounded-2xl animate-in zoom-in-95 duration-200">
            <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Lead Registered Successfully!</h2>
              <p className="text-sm text-slate-500 mt-1">
                Credited to Partner: <span className="font-semibold text-slate-800">{submittedLead.agencyName}</span>
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-blue-50/80 border border-blue-200 space-y-2">
              <span className="text-xs font-semibold uppercase text-brand-blue tracking-wider">
                Generated Student ID
              </span>
              <div className="text-3xl font-mono font-extrabold text-brand-blue">
                {submittedLead.studentCode}
              </div>
              <p className="text-xs text-slate-500">
                Student: {submittedLead.studentName}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <Button
                variant="outline"
                className="w-full h-11 rounded-xl border-slate-300 font-semibold"
                onClick={() => {
                  navigator.clipboard.writeText(
                    `Hello ${submittedLead.studentName}, your Nawins Student ID is ${submittedLead.studentCode}. You can track your UK university application here: https://nawinsedutech.com/track?id=${submittedLead.studentCode}`
                  );
                  toast.success("WhatsApp message copied to clipboard!");
                }}
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy WhatsApp Confirmation for Student
              </Button>

              <Button
                className="w-full h-11 rounded-xl bg-brand-blue hover:bg-brand-blue-dark text-white font-semibold"
                onClick={() => {
                  setFullName("");
                  setEmail("");
                  setPhone("");
                  setTargetProgram("");
                  setNotes("");
                  setSubmittedLead(null);
                }}
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Submit Another Student Lead
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="p-6 sm:p-8 bg-white border border-slate-200/90 shadow-md rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Partner Agency ID */}
              <div>
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider block mb-1.5">
                  Partner Agency Code *
                </label>
                <Input
                  value={agentId}
                  onChange={(e) => setAgentId(e.target.value.toUpperCase())}
                  placeholder="e.g. NAW-AGN-001"
                  className="font-mono text-base font-bold uppercase rounded-xl border-slate-300 h-11"
                  required
                />
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Don't have an Agency Code? Contact Nawins Director at +91 99437 38177.
                </span>
              </div>

              <div className="border-t border-slate-100 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Student Full Name (as per Passport) *
                  </label>
                  <Input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="rounded-xl h-11"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Student Phone / WhatsApp *
                  </label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="rounded-xl h-11"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Student Email Address *
                  </label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="rounded-xl h-11"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Target Destination
                  </label>
                  <select
                    value={destinationCountry}
                    onChange={(e) => setDestinationCountry(e.target.value)}
                    className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  >
                    <option value="UK">United Kingdom (UK)</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="Ireland">Ireland</option>
                    <option value="Germany">Germany</option>
                    <option value="France">France</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Preferred Intake
                  </label>
                  <select
                    value={targetIntake}
                    onChange={(e) => setTargetIntake(e.target.value)}
                    className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  >
                    <option value="Sep 2026">September 2026</option>
                    <option value="Jan 2027">January 2027</option>
                    <option value="May 2027">May 2027</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Target Course / Program (Optional)
                  </label>
                  <Input
                    value={targetProgram}
                    onChange={(e) => setTargetProgram(e.target.value)}
                    placeholder="e.g. MSc Data Science, MBA, BEng Mechanical"
                    className="rounded-xl h-11"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Special Notes / Qualifications / IELTS Score (Optional)
                  </label>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Bachelor's in CS (72%), IELTS 6.5, applying for University of Greenwich"
                    className="rounded-xl min-h-[80px]"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-brand-blue hover:bg-brand-blue-dark text-white font-semibold rounded-xl text-base transition-all shadow-sm"
                disabled={submitMutation.isPending}
              >
                {submitMutation.isPending ? "Submitting Lead..." : "Submit Student Lead 🚀"}
              </Button>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
}
