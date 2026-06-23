export type ProjectStatus = "ON TRACK" | "AT RISK" | "OFF TRACK" | "ON HOLD" | "COMPLETED"
export type ItemStatus = "DONE" | "IN PROGRESS" | "PENDING" | "BLOCKED"

export interface Milestone {
  title: string
  date: string
  status: ItemStatus
}

export interface ActionItem {
  item: string
  owner: string
  due: string
  status: ItemStatus
  notes?: string
}

export interface RiskIssue {
  description: string
  owner: string
  impact: "Low" | "Medium" | "High"
}

export interface WeeklyStatusReport {
  client: string
  code: string
  phase: string
  startDate: string
  endDate: string
  reportDate: string
  csm: string
  status: ProjectStatus
  projectTitle: string
  projectSubtitle: string
  summary: string
  currentWeek: number
  totalWeeks: number
  percentComplete: number
  timelineLabel: string
  weeksRemaining: number
  milestones: Milestone[]
  talkingPoints: string[]
  actionItems: ActionItem[]
  deliverables: string[]
  risks: RiskIssue[]
  preparedBy: string
  partnerLine: string
  website: string
}

export const reportData: WeeklyStatusReport = {
  client: "Dark Sky Data",
  code: "BD-NA",
  phase: "Execution",
  startDate: "06/15/2026",
  endDate: "06/19/2026",
  reportDate: "06/19/2026",
  csm: "Sai Malkapuram",
  status: "AT RISK",
  projectTitle: "Dark Sky Data",
  projectSubtitle: "Snowflake-Powered Conversational Intelligence Setup",
  summary:
    "Dark Sky is implementing a Snowflake-based data foundation to enable scalable, governed ingestion of dealership and operational data for analytics and AI use cases.",
  currentWeek: 4,
  totalWeeks: 12,
  percentComplete: 20,
  timelineLabel: "Today (06/19/2026)",
  weeksRemaining: 8,
  milestones: [
    { title: "Research and development part", date: "06/15/2026", status: "DONE" },
    {
      title:
        "Developed a Python script to extract data from the Authenticom API in the testing environment, enabling initial data ingestion and validation for downstream processing.",
      date: "06/17/2026",
      status: "DONE",
    },
    { title: "AWS setup", date: "06/18/2026", status: "DONE" },
    { title: "Migrating the Data to S3 buckets", date: "06/19/2026", status: "IN PROGRESS" },
  ],
  talkingPoints: [
    "Completed Authenticom API R&D and validation in the test environment, along with development of a Python-based ingestion framework featuring hash-based incremental loading.",
    "Finalized the API-to-S3 migration approach and deployment architecture.",
  ],
  actionItems: [
    {
      item: "Raised a request with client to provide the Production APIs",
      owner: "Dark Sky",
      due: "06/22/2026",
      status: "PENDING",
      notes: "Promised to provide the same by Monday (06/22/2026)",
    },
  ],
  deliverables: [],
  risks: [
    {
      description:
        "Production API endpoints from the client are still pending, blocking the transition to live data ingestion and end-to-end pipeline validation.",
      owner: "Dark Sky",
      impact: "High",
    },
  ],
  preparedBy: "Boolean Data Systems",
  partnerLine: "Snowflake Premier Partner",
  website: "booleandata.ai",
}

export const emptyReport: WeeklyStatusReport = {
  client: "",
  code: "",
  phase: "",
  startDate: "",
  endDate: "",
  reportDate: new Date().toLocaleDateString().split('/').reverse().join('/'),
  csm: "",
  status: "ON TRACK",
  projectTitle: "",
  projectSubtitle: "",
  summary: "",
  currentWeek: 0,
  totalWeeks: 0,
  percentComplete: 0,
  timelineLabel: "",
  weeksRemaining: 0,
  milestones: [],
  talkingPoints: [],
  actionItems: [],
  deliverables: [],
  risks: [],
  preparedBy: "Boolean Data Systems",
  partnerLine: "Snowflake Premier Partner",
  website: "booleandata.ai",
}
