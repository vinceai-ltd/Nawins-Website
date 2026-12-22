export interface BusinessStatistic {
  id: string;
  value: string;
  numericTarget: number;
  suffix: string;
  label: string;
  note?: string;
}

export const STATISTICS_CONFIG: BusinessStatistic[] = [
  {
    id: "visa_approval",
    value: "98%",
    numericTarget: 98,
    suffix: "%",
    label: "Visa Approval Rate",
    note: "Historical internal filing record; visa decisions remain solely with national immigration authorities.",
  },
  {
    id: "students_guided",
    value: "180+",
    numericTarget: 180,
    suffix: "+",
    label: "Students Guided",
  },
  {
    id: "university_partners",
    value: "50+",
    numericTarget: 50,
    suffix: "+",
    label: "University Partners",
  },
  {
    id: "uk_universities",
    value: "40+",
    numericTarget: 40,
    suffix: "+",
    label: "UK Universities",
  },
  {
    id: "study_destinations",
    value: "11",
    numericTarget: 11,
    suffix: "",
    label: "Study Destinations",
  },
];

export const STATS_BY_ID = Object.fromEntries(
  STATISTICS_CONFIG.map((s) => [s.id, s])
) as Record<string, BusinessStatistic>;
