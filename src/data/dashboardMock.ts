export type DashboardEmployee = {
  id: string;
  name: string;
  designation: string;
  department: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  isSpotlight: boolean;
};

export type DashboardAnnouncement = {
  id: string;
  title: string;
  message: string;
  date: string;
};

export type DashboardEvent = {
  id: string;
  title: string;
  date: string;
  location: string;
};

export type DashboardPoll = {
  id: string;
  question: string;
  options: string[];
};

export const dashboardEmployeesMock: DashboardEmployee[] = [
  {
    id: "emp_d_001",
    name: "Aarav Sharma",
    designation: "Senior Backend Engineer",
    department: "Engineering",
    workMode: "Hybrid",
    isSpotlight: false,
  },
  {
    id: "emp_d_002",
    name: "Meera Iyer",
    designation: "Frontend Engineer",
    department: "Engineering",
    workMode: "Remote",
    isSpotlight: true,
  },
  {
    id: "emp_d_003",
    name: "Rahul Verma",
    designation: "DevOps Engineer",
    department: "Infrastructure",
    workMode: "On-site",
    isSpotlight: false,
  },
  {
    id: "emp_d_004",
    name: "Ananya Sen",
    designation: "Product Manager",
    department: "Product",
    workMode: "Hybrid",
    isSpotlight: false,
  },
];

export const dashboardAnnouncementsMock: DashboardAnnouncement[] = [
  {
    id: "ann_001",
    title: "Townhall on Friday",
    message: "All hands townhall starts at 4 PM in the main hall.",
    date: "2026-02-27",
  },
  {
    id: "ann_002",
    title: "Policy Update",
    message: "Work-from-home guidelines are updated in the policy section.",
    date: "2026-02-20",
  },
];

export const dashboardEventsMock: DashboardEvent[] = [
  {
    id: "evt_001",
    title: "Hackathon Kickoff",
    date: "2026-03-12T10:00",
    location: "Auditorium",
  },
  {
    id: "evt_002",
    title: "Design Showcase",
    date: "2026-03-18T15:00",
    location: "Conference Room B",
  },
];

export const dashboardPollsMock: DashboardPoll[] = [
  {
    id: "pol_001",
    question: "Preferred format for monthly knowledge sharing?",
    options: ["Live Session", "Recorded Video", "Short Notes"],
  },
  {
    id: "pol_002",
    question: "Which team activity should we do next month?",
    options: ["Game Night", "Sports Day", "Volunteer Day"],
  },
];
