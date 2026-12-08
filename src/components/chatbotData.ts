import {
  HM_PROMPT_CATALOG,
  PRINCIPAL_PROMPT_CATALOG,
  STUDENT_PROMPT_CATALOG,
  TEACHER_PROMPT_CATALOG,
} from "./promptCatalog";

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

  teacher: TEACHER_PROMPT_CATALOG.map((p) => p.text),

  student: STUDENT_PROMPT_CATALOG.map((p) => p.text),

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

  principal: PRINCIPAL_PROMPT_CATALOG.map((p) => p.text),

  hm: HM_PROMPT_CATALOG.map((p) => p.text),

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

