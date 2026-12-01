export const QUICK_ACTIONS = [

  {

    id: "voice",

    icon: "mic" as const,

    label: "Voice Chat AI",

    description: "Hold mic and speak naturally",

    screen: "voice" as const,

  },

  {

    id: "chat",

    icon: "chat" as const,

    label: "Chat with AI",

    description: "Type or tap suggestions",

    screen: "chat" as const,

  },

];



export type PersonaGroup =

  | "teacher"

  | "student"

  | "management"

  | "principal"

  | "hm"

  | "admin"

  | "hr";



export const SUGGESTED_PROMPTS_BY_PERSONA: Record<PersonaGroup, string[]> = {

  teacher: [
    "Calculate my cumulative attendance percentage for the academic year.",
    "Provide a summary of my attendance records for the ongoing month.",
    "List students whose attendance percentage falls below the required threshold.",
    "show student of my class with low attendance",
    "show student of my class with high attendance",
    "name of student of my class who are absent today",
    "How many days was I absent this month?",
    "How many late entries do I have this month?",
    "How many total casual leave i have taken",
    "How many my leaves are remaining",
    "what is my leave quota for each leave type. only show my quota limit and leave type",
    "Give me total count of students in my class",
    "Show new admissions in my class",
    "Show withdrawn students in my class",
    "Show all students in my class along with parent phone number",
    "Show student names who have birthday in January in my class",
    "Identify students in my class with birthdays in the current month.",
    "Show my full weekly timetable",
    "Display my teaching schedule for the upcoming week.",
    "Indicate the class scheduled immediately after my current period.",
    "Which classes am I teaching?",
    "Who are my coteachers",
    "How many assignments have I created this month?",
    "Show me the assignments I have created for each of the classes I teach.",
    "what are school holidays this month",
    "Show my profile summary",
    "Who is my reporting authority",
    "Create assignment",
    "Review homework",
    "Mark attendance",
    "Apply for leave",
    "Create diary",
    "Reserve a book",
  ],

  student: [

    "Show my profile summary",

    "What is my attendance this month?",

    "What are the school holidays this month?",

    "Show my class timetable",

    "What homework is due this week?",

    "Who is my class teacher?",

  ],

  management: [

    "Outstanding fee pending across the school",

    "Show me our top vendor spend this year",
    
    "Show fee collection summary this month",

    "projected cash flow for the next 90 days",
    
    "What percentage of revenue goes to staff cost?",

    "What's our enquiry-to-admission conversion rate?",

    "Compare current strength to sanctioned capacity by class.",

    "Can you share the list of teachers along with their work load",

    "number of teachers subject wise",

    "which teachers are due for retirement in the next 3 years",

    "highest cost heads in descending order",

    "number of periods per teacher",

    "maximum staff absentess and late comers",

    "fee due quarter wise",

    "number of permanent or contractual employees",
  
    "Show monthly revenue lost to concessions, scholarships, and write-offs.",

  ],

  principal: [
    "Average teachers’ workload",
    "Number of periods per teacher",
    "Number of teachers subject wise",
    "Maximum staff absentees and late comers",
    "Number of permanent or contractual teachers",
    "Teachers due for retirement next three years",
    "What is the overall student attendance percentage today?",
    "Which class has the highest attendance today?",
    "Which class has the lowest attendance today?",
    "Which section has the highest number of absentees today?",
    "What is the student attendance trend for this week?",
    "Which class has the best attendance this month?",
    "Which section has the best attendance this month?",
    "What is the average attendance rate across all my sections this term?",
    "Which class has the best overall attendance this term?",
    "Which of my sections has the highest student attendance percentage this month?",
    "Which of my sections has the lowest student attendance percentage this month?",
    "How many sections across my classes have an attendance rate above 90% this month?",
    "Which students have low attendance this month?",
    "How does this month's student leave count compare with last month across my sections?",
    "Which students in my classes have been on leave for more than three consecutive days?",
    "How many students are absent today?",
    "How many students are on approved leave today?",
    "Which sections have not had attendance marked yet today?",
    "Which class is performing best this term?",
    "Which class has the lowest average marks?",
    "Which subject has the lowest average score?",
    "Which subject is the most difficult for students?",
    "Show the subject-wise pass percentage.",
    "Show students with low academic performance.",
    "How many admission applications have been received this year?",
    "How many admissions have been confirmed this year?",
    "Which class has the highest admission demand?",
    "How many students joined this month?",
    "Which classes have vacant seats?",
    "How many admission inquiries were received this week?",
    "How many admission inquiries were received this month?",
    "What is the admission conversion rate?",
    "Which bus routes have the highest operating costs, and how do their income and expenses compare?",
    "Show the highest school expense heads in descending order.",
    "Show the quarter-wise outstanding fee dues.",
    "Which bus routes experience the most delays?",
    "Which teacher handles the maximum number of classes?",
    "Which teachers are due for retirement in the next three years?",
    "Which staff members have the highest number of absences and late arrivals?",
    "Show the list of staff members ranked by salary, from highest to lowest.",
    "Show the list of permanent and contractual teachers.",
    "Show the subject-wise number of teachers.",
    "Show the department-wise teacher list.",
    "How many teachers are there in the school?",
    "Show the list of all teachers along with the number of periods they take.",
    "Show the list of all Heads of Departments (HODs).",
    "Show the list of all class teachers.",
    "How does this month's teacher attendance compare with last month's attendance across my team?",
    "What is today's overall teacher attendance?",
    "Which employees are absent today without applying for leave?",
  ],

  hm: [
    "Which students have both low attendance and low academic performance? Generate a list for intervention.",
    "Identify students with attendance below the prescribed percentage and notify their class teachers.",
    "Show me the teacher attendance summary for this week.",
    "Prepare a list of the number of leaves availed by the teachers of my segment.",
    "Calculate the number of latecomings by a teacher in a month. Send a reminder to all those who have more than three latecomings.",
    "Show today's attendance status for all teachers under me.",
    "Show today's attendance status for all class teachers under me.",
    "Show today's attendance status for all my sections.",
    "Which sections in my classes have not had attendance marked yet today?",
    "Which students have been absent for three consecutive days? Send their parents a message.",
    "Show me the list of all unapproved leaves of this month.",
    "How many teachers are absent today / on leave / late?",
    "Which teachers are absent today?",
    "Which teachers are on leave today?",
    "Show the current course completion status for all my sections.",
    "How many chapters are pending across all subjects in my sections?",
    "Which of my sections has the lowest course completion percentage?",
    "Show the progress of the Maths subject across all my class sections.",
    "Which supervised class and section have the highest and lowest assignment participation rates this year?",
    "Which students are consistently missing assignments across my supervised sections?",
    "Give me an overview of teachers' diary completion for the current academic year.",
    "How many assignments have teachers created across my supervised classes and sections?",
    "List students in my classes with attendance below 75% this term.",
    "Which of my sections has the highest student leave count this month?",
    "Which of my sections has the lowest student leave count this month?",
    "How does this month's teacher attendance compare to last month across my team?",
    "How many sections across my classes have an attendance rate above 90 this month?",
    "List all students who have been absent for 3 or more consecutive days in my sections.",
    "Identify teachers who have not marked attendance today and send them a reminder.",
    "Identify students scoring below 50% in the latest assessment and send their class teachers a reminder.",
    "Find teachers who are behind syllabus completion and send them a reminder",
  ],

  admin: [

    "Show total student count",

    "List staff on leave today",

    "What are the school holidays this month?",

    "Show class-wise student strength",

    "List pending admission applications",

    "Show employee count by department",

  ],

  hr: [

    "Give me today's HR summary.",

    "Show me all pending leave requests.",

    "Which employee contracts are expiring soon?",

    "List of teacher having birthday this month",

    "Which employees have excessive leave this month?",

    "Which employees have frequent attendance issues?",

    "Which employees are approaching their leave limit?",

    "Which employees are completing probation soon?",

    "Who is absent today, and which absences need my attention?",


  ],

};



/** @deprecated Use getSuggestedPrompts(roles) from utils/resolvePersona */

export const SUGGESTED_PROMPTS = SUGGESTED_PROMPTS_BY_PERSONA.teacher;



export type ChatbotScreen = "home" | "chat" | "voice";

