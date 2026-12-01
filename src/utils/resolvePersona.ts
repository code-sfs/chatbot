import {
  SUGGESTED_PROMPTS_BY_PERSONA,
  type PersonaGroup,
} from "../components/chatbotData";

const PERSONA_RULES: Array<{
  persona: PersonaGroup;
  match: "exact" | "contains" | "hm";
  keywords: string[];
}> = [
  { persona: "student", match: "exact", keywords: ["student"] },
  { persona: "principal", match: "contains", keywords: ["principal"] },
  { persona: "management", match: "contains", keywords: ["management"] },
  { persona: "hr", match: "contains", keywords: ["hr", "human resource"] },
  {
    persona: "hm",
    match: "hm",
    keywords: [
      "hm",
      "head mistress",
      "headmistress",
      "head master",
      "headmaster",
    ],
  },
  {
    persona: "admin",
    match: "contains",
    keywords: ["admin head", "school admin", "administrator"],
  },
];

function normalizeRoles(roles: string): string[] {
  // API returns Python str(list), e.g. "['HM', 'Teacher']" — strip brackets + quotes
  // the same way chatbotApi/utils/persona_resolver.normalize_roles does.
  return roles
    .replace(/[\[\]]/g, "")
    .split(",")
    .map((r) => r.trim().replace(/^['"]+|['"]+$/g, "").toLowerCase())
    .filter(Boolean);
}

function roleMatches(
  role: string,
  match: "exact" | "contains" | "hm",
  keywords: string[],
): boolean {
  if (match === "exact") return keywords.includes(role);
  if (match === "hm") {
    return (
      role === "hm" ||
      /\bhm\b/.test(role) ||
      keywords.some((kw) => kw !== "hm" && role.includes(kw))
    );
  }
  return keywords.some((kw) => role.includes(kw));
}

/** Mirrors chatbotApi/utils/persona_resolver.py role → persona mapping. */
export function resolvePersona(roles: string): PersonaGroup {
  const normalized = normalizeRoles(roles);

  for (const rule of PERSONA_RULES) {
    for (const role of normalized) {
      if (roleMatches(role, rule.match, rule.keywords)) return rule.persona;
    }
  }

  return "teacher";
}

export function getSuggestedPrompts(roles: string): string[] {
  const persona = resolvePersona(roles);
  return SUGGESTED_PROMPTS_BY_PERSONA[persona];
}
