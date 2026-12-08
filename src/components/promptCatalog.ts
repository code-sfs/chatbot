export type PromptKind = "query" | "action" | "hybrid";

export type PromptTopic =
  | "staff"
  | "student-attendance"
  | "academics"
  | "admissions"
  | "finance"
  | "transport"
  | "my-attendance"
  | "leaves"
  | "students"
  | "timetable"
  | "assignments"
  | "profile"
  | "library";

export interface SuggestedPrompt {
  text: string;
  kind: PromptKind;
  topic: PromptTopic;
  /** Shown in the default “For you” strip when no search/topic filter is active. */
  featured?: boolean;
}

export const PROMPT_KIND_LABELS: Record<PromptKind, string> = {
  query: "Ask",
  action: "Do",
  hybrid: "Ask & Do",
};

export const PROMPT_TOPIC_LABELS: Record<PromptTopic, string> = {
  staff: "Staff",
  "student-attendance": "Attendance",
  academics: "Academics",
  admissions: "Admissions",
  finance: "Finance",
  transport: "Transport",
  "my-attendance": "My attendance",
  leaves: "Leaves",
  students: "My class",
  timetable: "Timetable",
  assignments: "Assignments",
  profile: "Profile",
  library: "Library",
};

/** Principal catalog — structured for browse UI (kind + topic + featured). */
export const PRINCIPAL_PROMPT_CATALOG: SuggestedPrompt[] = [
  // Staff
  {
    text: "Average teacher's workload.",
    kind: "query",
    topic: "staff",
    featured: true,
  },
  {
    text: "Number of teachers subject wise.",
    kind: "query",
    topic: "staff",
    featured: true,
  },
  {
    text: "Maximum staff absentees and late comers.",
    kind: "query",
    topic: "staff",
  },
  {
    text: "Which staff members have the highest number of absences and late arrivals?",
    kind: "query",
    topic: "staff",
  },
  {
    text: "Show the list of staff members ranked by salary, from highest to lowest.",
    kind: "query",
    topic: "staff",
  },
  {
    text: "Which teachers are due for retirement in the next three years?",
    kind: "query",
    topic: "staff",
  },
  {
    text: "Show the department-wise teacher list.",
    kind: "query",
    topic: "staff",
  },
  {
    text: "Show the list of all class teachers.",
    kind: "query",
    topic: "staff",
  },
  {
    text: "What is today's overall teacher attendance?",
    kind: "query",
    topic: "staff",
    featured: true,
  },
  {
    text: "Which employees are absent today without applying for leave?",
    kind: "query",
    topic: "staff",
    featured: true,
  },
  {
    text: "Number of permanent or contractual teachers.",
    kind: "query",
    topic: "staff",
  },
  {
    text: "Which teacher handles the maximum number of classes?",
    kind: "query",
    topic: "staff",
  },
  {
    text: "How many teachers are there in the school?",
    kind: "query",
    topic: "staff",
  },

  // Student attendance
  {
    text: "Which class has the lowest attendance today?",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "Which class has the highest attendance today?",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "What is the overall student attendance percentage today?",
    kind: "query",
    topic: "student-attendance",
    featured: true,
  },
  {
    text: "What is the student attendance trend for this week?",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "Which section has the highest number of absentees today?",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "Which class has the best attendance this month?",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "Which section has the best attendance this month?",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "How many students are absent today?",
    kind: "query",
    topic: "student-attendance",
    featured: true,
  },
  {
    text: "How many students are on approved leave today?",
    kind: "query",
    topic: "student-attendance",
  },

  // Academics
  {
    text: "Show students with low academic performance.",
    kind: "query",
    topic: "academics",
  },
  {
    text: "Which class has the lowest average marks?",
    kind: "query",
    topic: "academics",
  },
  {
    text: "Which subject has the lowest average score?",
    kind: "query",
    topic: "academics",
  },
  {
    text: "Which subject is the most difficult for students?",
    kind: "query",
    topic: "academics",
  },

  // Admissions
  {
    text: "How many admission applications have been received this year?",
    kind: "query",
    topic: "admissions",
  },
  {
    text: "How many admissions have been confirmed this year?",
    kind: "query",
    topic: "admissions",
  },
  {
    text: "Which class has the highest admission demand?",
    kind: "query",
    topic: "admissions",
  },
  {
    text: "How many students joined this month?",
    kind: "query",
    topic: "admissions",
  },
  {
    text: "Which classes have vacant seats?",
    kind: "query",
    topic: "admissions",
  },
  {
    text: "How many admission inquiries were received this week?",
    kind: "query",
    topic: "admissions",
  },
  {
    text: "What is the admission conversion rate?",
    kind: "query",
    topic: "admissions",
  },

  // Finance
  {
    text: "Show the highest school expense heads in descending order.",
    kind: "query",
    topic: "finance",
  },
  {
    text: "Show the quarter-wise outstanding fee dues.",
    kind: "query",
    topic: "finance",
  },
];

/** Teacher catalog — structured for browse UI (kind + topic + featured). */
export const TEACHER_PROMPT_CATALOG: SuggestedPrompt[] = [
  // My attendance
  {
    text: "Calculate my cumulative attendance percentage for the academic year.",
    kind: "query",
    topic: "my-attendance",
    featured: true,
  },
  {
    text: "Provide a summary of my attendance records for the ongoing month.",
    kind: "query",
    topic: "my-attendance",
    featured: true,
  },
  {
    text: "How many days was I absent this month?",
    kind: "query",
    topic: "my-attendance",
  },
  {
    text: "How many late entries do I have this month?",
    kind: "query",
    topic: "my-attendance",
  },

  // Student attendance
  {
    text: "List students whose attendance percentage falls below the required threshold.",
    kind: "query",
    topic: "student-attendance",
    featured: true,
  },
  {
    text: "show student of my class with low attendance",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "show student of my class with high attendance",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "name of student of my class who are absent today",
    kind: "query",
    topic: "student-attendance",
    featured: true,
  },

  // Leaves
  {
    text: "how many total casual leave i have taken",
    kind: "query",
    topic: "leaves",
  },
  {
    text: "how many my leaves are remaining",
    kind: "query",
    topic: "leaves",
    featured: true,
  },
  {
    text: "what is my leave quota for each leave type. only show my quota limit and leave type",
    kind: "query",
    topic: "leaves",
  },

  // My class / students
  {
    text: "Give me total count of students in my class",
    kind: "query",
    topic: "students",
  },
  {
    text: "Show new admissions in my class",
    kind: "query",
    topic: "students",
  },
  {
    text: "Show withdrawn students in my class",
    kind: "query",
    topic: "students",
  },
  {
    text: "Show all students in my class along with parent phone number",
    kind: "query",
    topic: "students",
  },
  {
    text: "Show student names who have birthday in January in my class",
    kind: "query",
    topic: "students",
  },
  {
    text: "Identify students in my class with birthdays in the current month.",
    kind: "query",
    topic: "students",
  },

  // Timetable
  {
    text: "Show my full weekly timetable",
    kind: "query",
    topic: "timetable",
    featured: true,
  },
  {
    text: "Display my teaching schedule for the upcoming week.",
    kind: "query",
    topic: "timetable",
  },
  {
    text: "Indicate the class scheduled immediately after my current period.",
    kind: "query",
    topic: "timetable",
  },
  {
    text: "Which classes am I teaching?",
    kind: "query",
    topic: "timetable",
  },
  {
    text: "who are my coteachers",
    kind: "query",
    topic: "timetable",
  },
  {
    text: "what are school holidays this month",
    kind: "query",
    topic: "timetable",
  },

  // Assignments
  {
    text: "How many assignments have I created this month?",
    kind: "query",
    topic: "assignments",
  },
  {
    text: "Show me the assignments I have created for each of the classes I teach.",
    kind: "query",
    topic: "assignments",
  },

  // Profile
  {
    text: "Show my profile summary",
    kind: "query",
    topic: "profile",
  },
  {
    text: "display my salary",
    kind: "query",
    topic: "profile",
  },
  {
    text: "who is my reporting authority",
    kind: "query",
    topic: "profile",
  },
];

/** HM catalog — structured for browse UI (kind + topic + featured). */
export const HM_PROMPT_CATALOG: SuggestedPrompt[] = [
  // Student attendance / intervention
  {
    text: "Which students have both low attendance and low academic performance? Generate a list for intervention.",
    kind: "hybrid",
    topic: "students",
    featured: true,
  },
  {
    text: "Identify students with attendance below the prescribed percentage and notify their class teachers.",
    kind: "hybrid",
    topic: "student-attendance",
    featured: true,
  },
  {
    text: "Show today's attendance status for all my sections.",
    kind: "query",
    topic: "student-attendance",
    featured: true,
  },
  {
    text: "Which sections in my classes have not had attendance marked yet today?",
    kind: "hybrid",
    topic: "student-attendance",
  },
  {
    text: "Which students have been absent for three consecutive days? Send their parents a message.",
    kind: "hybrid",
    topic: "student-attendance",
  },
  {
    text: "List students in my classes with attendance below 75% this term.",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "Which of my sections has the highest student leave count this month?",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "Which of my sections has the lowest student leave count this month?",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "How many sections across my classes have an attendance rate above 90 this month?",
    kind: "query",
    topic: "student-attendance",
  },
  {
    text: "List all students who have been absent for 3 or more consecutive days in my sections.",
    kind: "query",
    topic: "student-attendance",
  },

  // Staff / teacher attendance
  {
    text: "Show me the teacher attendance summary for this week.",
    kind: "query",
    topic: "staff",
    featured: true,
  },
  {
    text: "Show today's attendance status for all teachers under me.",
    kind: "query",
    topic: "staff",
    featured: true,
  },
  {
    text: "Show today's attendance status for all class teachers under me.",
    kind: "query",
    topic: "staff",
  },
  {
    text: "How many teachers are absent today / on leave / late?",
    kind: "query",
    topic: "staff",
  },
  {
    text: "Which teachers are absent today?",
    kind: "query",
    topic: "staff",
  },
  {
    text: "Which teachers are on leave today?",
    kind: "query",
    topic: "staff",
  },
  {
    text: "How does this month's teacher attendance compare to last month across my team?",
    kind: "query",
    topic: "staff",
  },
  {
    text: "Calculate the number of latecomings by a teacher in a month. Send a reminder to all those who have more than three latecomings.",
    kind: "hybrid",
    topic: "staff",
  },
  {
    text: "Identify teachers who have not marked attendance today and send them a reminder.",
    kind: "hybrid",
    topic: "staff",
  },

  // Leaves
  {
    text: "Prepare a list of the number of leaves availed by the teachers of my segment.",
    kind: "query",
    topic: "leaves",
  },
  {
    text: "Show me the list of all unapproved leaves of this month.",
    kind: "query",
    topic: "leaves",
    featured: true,
  },

  // Academics / syllabus
  {
    text: "Show the current course completion status for all my sections.",
    kind: "query",
    topic: "academics",
  },
  {
    text: "How many chapters are pending across all subjects in my sections?",
    kind: "query",
    topic: "academics",
  },
  {
    text: "Which of my sections has the lowest course completion percentage?",
    kind: "query",
    topic: "academics",
  },
  {
    text: "Show the progress of the Maths subject across all my class sections.",
    kind: "query",
    topic: "academics",
  },
  {
    text: "Give me an overview of teachers' diary completion for the current academic year.",
    kind: "query",
    topic: "academics",
  },
  {
    text: "Find teachers who are behind syllabus completion and send them a reminder",
    kind: "hybrid",
    topic: "academics",
  },
  {
    text: "Identify students scoring below 50% in the latest assessment and send their class teachers a reminder.",
    kind: "hybrid",
    topic: "academics",
  },

  // Assignments
  {
    text: "Which supervised class and section have the highest and lowest assignment participation rates this year?",
    kind: "query",
    topic: "assignments",
  },
  {
    text: "Which students are consistently missing assignments across my supervised sections?",
    kind: "hybrid",
    topic: "assignments",
  },
  {
    text: "How many assignments have teachers created across my supervised classes and sections?",
    kind: "query",
    topic: "assignments",
  },
];

/** Student catalog — structured for browse UI (kind + topic + featured). */
export const STUDENT_PROMPT_CATALOG: SuggestedPrompt[] = [
  // Attendance
  {
    text: "What is my current attendance percentage?",
    kind: "query",
    topic: "my-attendance",
    featured: true,
  },
  {
    text: "Do I have any attendance shortage warning?",
    kind: "query",
    topic: "my-attendance",
    featured: true,
  },
  {
    text: "What is my attendance percentage for the current academic year?",
    kind: "query",
    topic: "my-attendance",
  },
  {
    text: "On which dates was I absent during this academic session?",
    kind: "query",
    topic: "my-attendance",
  },
  {
    text: "How many days was I absent this month?",
    kind: "query",
    topic: "my-attendance",
  },
  {
    text: "Show my attendance for the last 7 days.",
    kind: "query",
    topic: "my-attendance",
  },
  {
    text: "Show my attendance for the current month.",
    kind: "query",
    topic: "my-attendance",
    featured: true,
  },
  {
    text: "What was my attendance percentage last month?",
    kind: "query",
    topic: "my-attendance",
  },
  {
    text: "Was I marked absent today?",
    kind: "query",
    topic: "my-attendance",
  },
  {
    text: "What is the minimum attendance required to appear for exams?",
    kind: "query",
    topic: "my-attendance",
  },

  // Academics / exams
  {
    text: "What are my Term 2 results?",
    kind: "query",
    topic: "academics",
  },
  {
    text: "Show the latest exam results.",
    kind: "query",
    topic: "academics",
    featured: true,
  },
  {
    text: "Show my Term 1 results.",
    kind: "query",
    topic: "academics",
  },
  {
    text: "Have I cleared all subject examinations?",
    kind: "query",
    topic: "academics",
  },
  {
    text: "What is my rank in class?",
    kind: "query",
    topic: "academics",
  },
  {
    text: "Show my exam schedule.",
    kind: "query",
    topic: "academics",
  },

  // Assignments
  {
    text: "Show all my pending assignments.",
    kind: "query",
    topic: "assignments",
    featured: true,
  },
  {
    text: "Show my assignment submission status.",
    kind: "query",
    topic: "assignments",
  },
  {
    text: "How many of my assignments are overdue?",
    kind: "query",
    topic: "assignments",
  },
  {
    text: "Show my assignment status with assignment names.",
    kind: "query",
    topic: "assignments",
  },
  {
    text: "Show teacher feedback on my assignment.",
    kind: "query",
    topic: "assignments",
  },

  // Fees
  {
    text: "What is my total fee due?",
    kind: "query",
    topic: "finance",
    featured: true,
  },
  {
    text: "Do I have any pending fines?",
    kind: "query",
    topic: "finance",
  },
  {
    text: "Show my fee payment history.",
    kind: "query",
    topic: "finance",
  },
  {
    text: "What is the fee structure for my class?",
    kind: "query",
    topic: "finance",
  },
  {
    text: "When is the next fee payment deadline?",
    kind: "query",
    topic: "finance",
  },

  // Timetable
  {
    text: "Show my timetable for today.",
    kind: "query",
    topic: "timetable",
  },
  {
    text: "How many periods do I have today?",
    kind: "query",
    topic: "timetable",
  },
  {
    text: "Which periods do I have after lunch on Monday?",
    kind: "query",
    topic: "timetable",
  },

  // Profile / meetings
  {
    text: "When is my next parent-teacher meeting?",
    kind: "query",
    topic: "profile",
  },
];
