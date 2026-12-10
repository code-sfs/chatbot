/**
 * Client mirror of chatbotApi/utils/action_flow_access.py.
 * Used when the UI picks a flow without a classify result (lexical overrides
 * and an already-open flow). Classify denials still prefer the backend message.
 */

const STAFF_LABELS: Record<string, string> = {
  assignment_create: "create assignment",
  assignment: "create assignment",
  attendance: "mark attendance",
  voice_attendance: "mark attendance",
  full_voice_attendance: "mark attendance",
  review_submission: "review submissions",
  review: "review submissions",
  marks_entry: "enter marks",
  marks: "enter marks",
  teacher_diary: "use the teacher diary",
  course_progress: "view course progress",
  leave: "apply for leave",
  leave_approval: "approve leave",
  student_leave_approval: "approve student leave",
  message_create: "create a message",
  message: "create a message",
  approval_disambiguation: "approve leave",
  complaint: "file a complaint",
};

const STUDENT_LABELS: Record<string, string> = {
  assignment_submit: "submit an assignment",
  submission: "submit an assignment",
};

const HEALTH_CARD_FLOWS = new Set(["health_card"]);
const REQUISITION_FLOWS = new Set(["requisition", "requisition_request"]);

/** Matches backend FINANCE_ALLOWED_FLOWS (+ UI aliases). */
const FINANCE_ALLOWED_FLOWS = new Set([
  "leave",
  "leave_approval",
  "library",
  "library_reserve_book",
  "complaint",
]);

/** Mirrors backend STAFF_LEAVE_APPROVER_PERSONAS via role keywords. */
function isStaffLeaveApproverPersona(roles: string[]): boolean {
  return roles.some((role) => {
    if (role.includes("principal")) return true;
    if (
      role === "hm" ||
      /\bhm\b/.test(role) ||
      role.includes("head mistress") ||
      role.includes("headmistress") ||
      role.includes("head master") ||
      role.includes("headmaster")
    ) {
      return true;
    }
    if (role === "hr" || /\bhr\b/.test(role) || role.includes("human resource")) {
      return true;
    }
    if (role.includes("finance") || role.includes("account")) return true;
    if (role.includes("management")) return true;
    if (role.includes("transport")) return true;
    if (role.includes("it development") || role === "it") return true;
    if (role.includes("admin") && !role.includes("class")) return true;
    return false;
  });
}

function isHmRole(roles: string[]): boolean {
  return roles.some(
    (role) =>
      role === "hm" ||
      /\bhm\b/.test(role) ||
      role.includes("head mistress") ||
      role.includes("headmistress") ||
      role.includes("head master") ||
      role.includes("headmaster"),
  );
}

function isHrRole(roles: string[]): boolean {
  return roles.some(
    (role) =>
      role === "hr" || /\bhr\b/.test(role) || role.includes("human resource"),
  );
}

const TEACHING_FLOWS = new Set([
  "assignment_create",
  "assignment",
  "review_submission",
  "review",
  "marks_entry",
  "marks",
  "teacher_diary",
  "course_progress",
]);

const ATTENDANCE_FLOWS = new Set([
  "attendance",
  "voice_attendance",
  "full_voice_attendance",
]);

function isTeachingRole(roles: string[]): boolean {
  return roles.some((role) => /\bteacher\b/.test(role));
}

function isClassTeacherRole(roles: string[]): boolean {
  return roles.some((role) => role.includes("class teacher"));
}

export function canApproveStaffLeave(
  roles: string | string[] | undefined | null,
): boolean {
  return isStaffLeaveApproverPersona(normalizeRoles(roles));
}

function isPrincipalRole(roles: string[]): boolean {
  return roles.some((role) => role.includes("principal"));
}

export function canApproveStudentLeave(
  roles: string | string[] | undefined | null,
): boolean {
  const cleaned = normalizeRoles(roles);
  if (isHrRole(cleaned)) return false;
  if (isPrincipalRole(cleaned) || isHmRole(cleaned)) return true;
  return isClassTeacherRole(cleaned);
}

/** Class teachers: class/section filter. Principal/HM: school-wide pending list. */
export function studentLeaveUsesClassScope(
  roles: string | string[] | undefined | null,
): boolean {
  const cleaned = normalizeRoles(roles);
  if (isPrincipalRole(cleaned) || isHmRole(cleaned)) return false;
  return true;
}

/** Rewrite ambiguous leave-approval intent like backend resolve_leave_approval_intent_flow. */
export function resolveLeaveApprovalIntentFlow(
  flow: string | undefined | null,
  roles: string | string[] | undefined | null,
): string | null | undefined {
  if (flow !== "approval_disambiguation") return flow;
  const canStaff = canApproveStaffLeave(roles);
  const canStudent = canApproveStudentLeave(roles);
  if (canStaff && canStudent) return "approval_disambiguation";
  if (canStaff) return "leave_approval";
  if (canStudent) return "student_leave_approval";
  return "leave_approval";
}

export const HEALTH_CARD_UNAUTHORIZED_MESSAGE =
  "You are not authorized to update health cards.";

function normalizeRoles(roles: string | string[] | undefined | null): string[] {
  if (!roles) return [];
  const parts = Array.isArray(roles) ? roles : String(roles).split(",");
  return parts
    .flatMap((role) =>
      String(role)
        .replace(/[[\]]/g, "")
        .split(","),
    )
    .map((role) => role.trim().replace(/^['"]|['"]$/g, "").toLowerCase())
    .filter(Boolean);
}

function flowLabel(flow: string): string | null {
  return (
    STAFF_LABELS[flow] ||
    STUDENT_LABELS[flow] ||
    (flow === "library" || flow === "library_reserve_book"
      ? "reserve a book"
      : null)
  );
}

/** Matches persona_config finance rule: roles containing finance or account. */
function isFinancePersona(roles: string[]): boolean {
  return roles.some(
    (role) => role.includes("finance") || role.includes("account"),
  );
}

function isTransportPersona(roles: string[]): boolean {
  return roles.some((role) => role.includes("transport"));
}

export function roleDenialMessage(
  flow: string | undefined | null,
  roles: string | string[] | undefined | null,
): string | null {
  if (!flow) return null;
  const cleaned = normalizeRoles(roles);
  const isStudent = cleaned.some((role) => role === "student");
  const isNurse = cleaned.some((role) => role.includes("nurse"));

  if (isNurse && flow !== "health_card" && flow !== "complaint") {
    const label = flowLabel(flow);
    if (label) {
      return `You are not authorised to ${label}.`;
    }
  }

  // Finance/account: only leave, staff leave approval, library, complaint.
  // Principal / teacher / other staff are unchanged (finance keywords only).
  if (isFinancePersona(cleaned) && !FINANCE_ALLOWED_FLOWS.has(flow)) {
    const label = flowLabel(flow);
    if (label) {
      return `You are not authorised to ${label}.`;
    }
  }

  // Transport: cannot send messages (including to students).
  if (
    isTransportPersona(cleaned) &&
    (flow === "message_create" || flow === "message")
  ) {
    return "You are not authorised to create a message.";
  }

  if (HEALTH_CARD_FLOWS.has(flow)) {
    return isNurse ? null : HEALTH_CARD_UNAUTHORIZED_MESSAGE;
  }

  if (REQUISITION_FLOWS.has(flow)) {
    return isHmRole(cleaned)
      ? null
      : "You are not authorised to create a requisition request.";
  }

  if (flow === "leave_approval") {
    return canApproveStaffLeave(cleaned)
      ? null
      : "You are not authorised to approve leave.";
  }

  if (flow === "approval_disambiguation") {
    return canApproveStaffLeave(cleaned) || canApproveStudentLeave(cleaned)
      ? null
      : "You are not authorised to approve leave.";
  }

  if (flow === "student_leave_approval") {
    return canApproveStudentLeave(cleaned)
      ? null
      : "You are not authorised to approve student leave.";
  }

  // Same role text as the backend. Principal, HM, and HR pass only when a
  // teacher role is also on the login. Attendance needs Class Teacher.
  if (ATTENDANCE_FLOWS.has(flow) && !isClassTeacherRole(cleaned)) {
    return "You are not authorised to mark attendance.";
  }
  if (TEACHING_FLOWS.has(flow) && !isTeachingRole(cleaned)) {
    const teachingLabel = STAFF_LABELS[flow];
    if (teachingLabel) {
      return `You are not authorised to ${teachingLabel}.`;
    }
  }

  const staffLabel = STAFF_LABELS[flow];
  if (staffLabel) {
    if (cleaned.length === 0 || isStudent) {
      return `You are not authorised to ${staffLabel}.`;
    }
    return null;
  }

  const studentLabel = STUDENT_LABELS[flow];
  if (studentLabel) {
    if (cleaned.length === 0 || !isStudent) {
      return `You are not authorised to ${studentLabel}.`;
    }
  }
  return null;
}
