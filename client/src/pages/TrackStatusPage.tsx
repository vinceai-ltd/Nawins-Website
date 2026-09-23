import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  CheckCircle2,
  Clock,
  GraduationCap,
  Plane,
  FileCheck,
  Send,
  Award,
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { useLocation } from "wouter";

const MILESTONES = [
  { key: "lead", label: "Registration & Lead Created", desc: "Profile submitted to Nawins Education", icon: Send },
  { key: "counselling", label: "Profile & Counselling", desc: "University & course selection completed", icon: Clock },
  { key: "documents_pending", label: "Document Verification", desc: "Transcripts, SOP & IELTS checked", icon: FileCheck },
  { key: "applied", label: "University Application", desc: "Application submitted to UK University", icon: GraduationCap },
  { key: "conditional_offer", label: "Conditional Offer", desc: "University offer letter received", icon: Award },
  { key: "unconditional_offer", label: "Unconditional Offer", desc: "Academic conditions satisfied", icon: CheckCircle2 },
  { key: "cas_issued", label: "CAS Letter Issued", desc: "Confirmation of Acceptance for Studies ready", icon: ShieldCheck },
  { key: "visa_approved", label: "UKVI Visa Approved", desc: "Student visa granted by Home Office", icon: Plane },
  { key: "enrolled", label: "Enrolled & Ready to Fly", desc: "Pre-departure briefing & flight booked", icon: Sparkles },
];

export default function TrackStatusPage() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialId = searchParams.get("id") || "";

  const [inputCode, setInputCode] = useState(initialId);
  const [activeCode, setActiveCode] = useState(initialId.trim().toUpperCase());

  const { data, isLoading, isError, refetch } = trpc.clientManager.trackStudent.useQuery(
    { studentCode: activeCode },
    { enabled: Boolean(activeCode) }
  );

  useEffect(() => {
    if (initialId) {
      setInputCode(initialId);
      setActiveCode(initialId.trim().toUpperCase());
    }
  }, [initialId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputCode.trim().toUpperCase();
    if (clean) {
      setActiveCode(clean);
      window.history.replaceState(null, "", `/track?id=${encodeURIComponent(clean)}`);
    }
  };

  const student = data?.student;
  const currentStageIndex = student
    ? MILESTONES.findIndex((m) => m.key === student.currentStage)
    : -1;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/20 to-white pt-24 pb-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-brand-blue font-semibold text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Official Application Tracker
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight">
            Track Your Study Abroad Journey
          </h1>
          <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
            Enter your Nawins Student ID (e.g., <span className="font-mono font-bold text-brand-blue">NAW-STU-2026-0001</span>) to see real-time offer, CAS, and visa progress.
          </p>
        </div>

        {/* Search Bar */}
        <Card className="p-4 sm:p-5 border border-slate-200/80 shadow-md rounded-2xl bg-white">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <Input
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                placeholder="Enter Student ID (e.g. NAW-STU-2026-0001)"
                className="pl-12 h-12 text-base font-mono uppercase tracking-wider rounded-xl border-slate-200"
                required
              />
            </div>
            <Button
              type="submit"
              className="h-12 px-8 bg-brand-blue hover:bg-brand-blue-dark text-white font-semibold rounded-xl transition-all shadow-sm"
              disabled={isLoading}
            >
              {isLoading ? "Checking..." : "Track Status"}
            </Button>
          </form>
        </Card>

        {/* Results Area */}
        {activeCode && !isLoading && data && !data.found && (
          <Card className="p-8 text-center space-y-3 border-amber-200 bg-amber-50/50 rounded-2xl">
            <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">Student ID Not Found</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              We couldn't locate any record matching <span className="font-mono font-bold text-slate-900">{activeCode}</span>. Please verify the code on your WhatsApp confirmation or consult your counsellor.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/919943738177?text=Hello%20Nawins,%20I%20need%20help%20tracking%20my%20Student%20ID."
                target="_blank"
                rel="noreferrer"
              >
                <Button variant="outline" className="rounded-xl border-slate-300">
                  <MessageCircle className="w-4 h-4 mr-2 text-emerald-600" />
                  Contact Support on WhatsApp
                </Button>
              </a>
            </div>
          </Card>
        )}

        {student && (
          <div className="space-y-6 animate-in fade-in-50 duration-300">
            {/* Student Summary Card */}
            <Card className="p-6 sm:p-8 bg-white border border-slate-200 shadow-sm rounded-2xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-6">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold text-slate-900">{student.fullName}</h2>
                    <Badge className="bg-brand-blue/10 text-brand-blue font-mono border-0 text-sm px-2.5 py-0.5">
                      {student.studentCode}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-500 mt-1">
                    Destination: <span className="font-semibold text-slate-700">{student.destinationCountry}</span>
                    {student.targetProgram && <> • Program: <span className="font-semibold text-slate-700">{student.targetProgram}</span></>}
                    {student.targetIntake && <> • Intake: <span className="font-semibold text-slate-700">{student.targetIntake}</span></>}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/919943738177?text=Hi%20Nawins,%20I%20am%20${encodeURIComponent(student.fullName)}%20(${student.studentCode}).%20I%20have%20a%20question%20regarding%20my%20application.`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-10">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat with Counsellor
                    </Button>
                  </a>
                </div>
              </div>

              {/* Counsellor Notes Banner (If any) */}
              {student.counsellorNotes && (
                <div className="mt-4 p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-sm text-slate-700 flex items-start gap-3">
                  <Clock className="w-4 h-4 text-brand-blue mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-brand-blue">Counsellor Latest Update: </span>
                    {student.counsellorNotes}
                  </div>
                </div>
              )}
            </Card>

            {/* Application Progress Timeline */}
            <Card className="p-6 sm:p-8 bg-white border border-slate-200 shadow-sm rounded-2xl">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-brand-blue" />
                Live Application Milestones
              </h3>

              <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
                {MILESTONES.map((step, idx) => {
                  const isCompleted = idx < currentStageIndex;
                  const isCurrent = idx === currentStageIndex;
                  const isUpcoming = idx > currentStageIndex;
                  const Icon = step.icon;

                  return (
                    <div key={step.key} className="relative flex items-start gap-4">
                      {/* Milestone Icon Indicator */}
                      <div
                        className={`absolute -left-6 sm:-left-8 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 transition-all ${
                          isCompleted
                            ? "bg-emerald-500 border-emerald-500 text-white shadow-sm"
                            : isCurrent
                            ? "bg-brand-blue border-brand-blue text-white ring-4 ring-blue-100 animate-pulse"
                            : "bg-white border-slate-300 text-slate-400"
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Icon className="w-3.5 h-3.5" />
                        )}
                      </div>

                      {/* Milestone Details */}
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4
                            className={`text-base font-semibold ${
                              isCompleted || isCurrent ? "text-slate-900" : "text-slate-400"
                            }`}
                          >
                            {step.label}
                          </h4>
                          {isCurrent && (
                            <Badge className="bg-blue-600 text-white text-[11px] font-semibold py-0 px-2 rounded-full">
                              In Progress
                            </Badge>
                          )}
                          {isCompleted && (
                            <span className="text-xs text-emerald-600 font-medium">Completed</span>
                          )}
                        </div>
                        <p className={`text-xs sm:text-sm mt-0.5 ${isCurrent ? "text-slate-700" : "text-slate-500"}`}>
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
