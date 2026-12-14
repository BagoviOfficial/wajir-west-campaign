export type ProjectStatus = "Completed" | "Ongoing" | "Delayed" | "Proposed";

export type ProjectRecord = {
  id: string;
  title: string;
  category: string;
  ward: string;
  location: string;
  status: ProjectStatus;
  funding: string;
  implementingAgency: string;
  budget: string;
  period: string;
  summary: string;
  source: string;
  sourceLabel: string;
  verified: boolean;
};

export const projectRecords: ProjectRecord[] = [];

export const projectCategories = [
  "All categories",
  "Education",
  "Water",
  "Healthcare",
  "Roads & infrastructure",
  "Economic development",
  "Environment"
];

export const officialProfile = {
  name: "Hon. Farah Yussuf Mohamed",
  role: "Member of the National Assembly",
  constituency: "Wajir West",
  source: "https://parliament.go.ke/the-national-assembly/hon-farah-yussuf-mohamed",
  sourceLabel: "Parliament of Kenya — official profile"
};
