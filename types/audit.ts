export type AuditAction =
  | "approve_document"
  | "reject_document"
  | "send_document"
  | "create_company"
  | "create_work"
  | "register_measurement"
  | "edit_user"
  | "login";

export type AuditActionFilter = AuditAction | "";

export type AuditPeriod = "7d" | "30d" | "90d" | "all";

export type AuditRecord = {
  id: string;
  action: AuditAction;
  actor: string;
  process: string;
  company: string;
  // data e hora no formato AAAA-MM-DDTHH:mm
  occurredAt: string;
};
