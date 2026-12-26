import { getPeriodDateTime } from "@/lib/formatters";
import type { Company } from "@/types/company";
import type { DashboardStat, PendingAnalysis } from "@/types/dashboard";
import type { Work } from "@/types/work";
import type { Measurement } from "@/types/measurement";
import type { Pendency } from "@/types/pendency";
import type { UserRecord } from "@/types/user";
import type { AuditRecord } from "@/types/audit";
import type { ReportRecord } from "@/types/report";
import type { Process } from "@/types/process";

// Todo o conteúdo deste arquivo são dados mock, usados para testes.
// Posteriormente serão substituídos pelos dados da API.

export const MOCK_STATS: DashboardStat[] = [
  { id: "works-in-progress", value: 12, label: "Obras em andamento", color: "blue" },
  { id: "documents-sent", value: 84, label: "Documentos enviados", color: "purple" },
  { id: "pending-review", value: 32, label: "Pendentes de análise", color: "orange" },
  { id: "approved", value: 18, label: "Aprovados", color: "green" },
];

export const MOCK_PENDING_ANALYSES: PendingAnalysis[] = [
    {
        id: "1",
        processId: "1",
        work: "Reforma Escola Central",
        document: "Certidão Federal",
        company:"Construtora Alfa",
        sentAt:"2024-05-21",
    },
    {
        id: "2",
        processId: "2",
        work: "Pavimentação Rua A",
        document:"FGTS",
        company:"Construtora Beta",
        sentAt:"2024-05-21",
    },
    {
        id:"3",
        processId: "3",
        work:"Construção UBS",
        document:"Contrato Social",
        company:"Construtora Gama",
        sentAt:"2024-05-20",
    },
];

export const MOCK_COMPANIES: Company[] = [
  { id: "1", legalName: "Construtora Alfa Ltda", tradeName: "Construtora Alfa", cnpj: "12345678000190", email: "construtora@gmail.com", address: "Rua Monsenhor Leitão", phone: "88994634670", createdAt: "2026-07-17", updatedAt: "2026-09-28", worksCount: 4, status: "active" },
  { id: "2", legalName: "Edificações Bravo S.A.", tradeName: "Bravo Engenharia", cnpj: "23456789000111", email: "contato@bravoeng.com.br", address: "Av. Santos Dumont, 1200", phone: "85988124503", createdAt: "2026-07-02", worksCount: 2, status: "active" },
  { id: "3", legalName: "Construtora Charlie Ltda", tradeName: "Charlie Obras", cnpj: "34567890000122", email: "contato@charlieobras.com.br", address: "Rua Padre Cícero, 45", phone: "88996217834", createdAt: "2026-06-21", worksCount: 7, status: "inactive" },
  { id: "4", legalName: "Delta Empreendimentos Ltda", tradeName: "Delta Empreend.", cnpj: "45678901000133", email: "contato@deltaempreend.com.br", address: "Rua Barão do Rio Branco, 310", phone: "85987450921", createdAt: "2026-06-09", worksCount: 1, status: "active" },
  { id: "5", legalName: "Echo Construções Ltda", tradeName: "Echo Construções", cnpj: "12578658000190", email: "contato@echoconstrucoes.com.br", address: "Rua São Francisco, 78", phone: "88993563385", createdAt: "2026-05-30", worksCount: 0, status: "inactive" },
  { id: "6", legalName: "Foxtrot Engenharia Ltda", tradeName: "Foxtrot", cnpj: "56789012000144", email: "contato@foxtrot.eng.br", address: "Av. Dom Luís, 500", phone: "85991028476", createdAt: "2026-05-14", worksCount: 3, status: "active" },
  { id: "7", legalName: "Golf Pavimentações S.A.", tradeName: "Golf Pavimentos", cnpj: "67890123000155", email: "contato@golfpavimentos.com.br", address: "Rua José de Alencar, 90", phone: "88992457610", createdAt: "2026-04-27", worksCount: 5, status: "active" },
  { id: "8", legalName: "Hotel Infraestrutura Ltda", tradeName: "Hotel Infra", cnpj: "78901234000166", email: "contato@hotelinfra.com.br", address: "Av. Padre Ibiapina, 233", phone: "88994806132", createdAt: "2026-04-08", worksCount: 0, status: "inactive" },
  { id: "9", legalName: "India Saneamento Ltda", tradeName: "India Saneamento", cnpj: "89012345000177", email: "contato@indiasaneamento.com.br", address: "Rua Coronel Alves, 17", phone: "85986731245", createdAt: "2026-03-19", worksCount: 6, status: "active" },
  { id: "10", legalName: "Juliet Obras Civis Ltda", tradeName: "Juliet Obras", cnpj: "90123456000188", email: "contato@julietobras.com.br", address: "Av. Leão Sampaio, 870", phone: "88997014358", createdAt: "2026-02-25", worksCount: 2, status: "active" },
  { id: "11", legalName: "Kilo Edificações S.A.", tradeName: "Kilo Edificações", cnpj: "01234567000199", email: "contato@kiloedificacoes.com.br", address: "Rua Santa Luzia, 64", phone: "85989356072", createdAt: "2026-02-11", worksCount: 1, status: "inactive" },
  { id: "12", legalName: "Lima Construtora Ltda", tradeName: "Lima Construtora", cnpj: "11223344000155", email: "contato@limaconstrutora.com.br", address: "Av. Castelo Branco, 1500", phone: "88995682019", createdAt: "2026-01-20", worksCount: 8, status: "active" },
];

export const MOCK_WORKS: Work[] = [
  { id: "1", code: "OBR-2026-042", title: "Reforma Central", company: { id: "1", name: "Construtora Alfa" }, status: "completed", createdAt: "2026-09-09" },
  { id: "2", code: "OBR-2026-038", title: "Escola João XXIII", company: { id: "2", name: "Bravo Engenharia" }, status: "in_progress", createdAt: "2026-08-20" },
  { id: "3", code: "OBR-2026-031", title: "Pavimentação Rua A", company: { id: "3", name: "Charlie Obras" }, status: "in_progress", createdAt: "2026-07-15" },
  { id: "4", code: "OBR-2026-027", title: "Construção UBS", company: { id: "4", name: "Delta Empreend." }, status: "in_progress", createdAt: "2026-06-30" },
  { id: "5", code: "OBR-2026-019", title: "Ponte do rio seco", company: { id: "1", name: "Construtora Alfa" }, status: "paused", createdAt: "2026-05-12" },
  { id: "6", code: "OBR-2026-015", title: "Praça da Matriz", company: { id: "2", name: "Bravo Engenharia" }, status: "completed", createdAt: "2026-04-03" },
  { id: "7", code: "OBR-2026-011", title: "Drenagem Bairro Sul", company: { id: "3", name: "Charlie Obras" }, status: "paused", createdAt: "2026-03-18" },
  { id: "8", code: "OBR-2026-007", title: "Creche Municipal", company: { id: "4", name: "Delta Empreend." }, status: "in_progress", createdAt: "2026-02-09" },
];

export const MOCK_MEASUREMENTS: Measurement[] = [
  { id: "1", number: 2, work: { id: "1", title: "Reforma Central" }, date: "2026-09-09", accumulatedValue: 320000 },
  { id: "2", number: 1, work: { id: "2", title: "Escola João XXIII" }, date: "2026-09-09", accumulatedValue: 270000 },
  { id: "3", number: 3, work: { id: "3", title: "Pavimentação Rua A" }, date: "2026-09-09", accumulatedValue: 230000 },
  { id: "4", number: 2, work: { id: "4", title: "Construção UBS" }, date: "2026-09-09", accumulatedValue: 450000 },
  { id: "5", number: 1, work: { id: "5", title: "Ponte do rio seco" }, date: "2026-09-09", accumulatedValue: 350000 },
  { id: "6", number: 1, work: { id: "1", title: "Reforma Central" }, date: "2026-08-10", accumulatedValue: 150000 },
  { id: "7", number: 2, work: { id: "3", title: "Pavimentação Rua A" }, date: "2026-08-10", accumulatedValue: 160000 },
  { id: "8", number: 1, work: { id: "4", title: "Construção UBS" }, date: "2026-07-05", accumulatedValue: 200000 },
];

export const MOCK_PENDENCIES: Pendency[] = [
  { id: "1", process: "OBR-2024-014", department: "Financeiro", assignee: "Clark", reason: "Certidão vencida", date: "2026-10-22", status: "approved" },
  { id: "2", process: "OBR-2024-014", department: "Financeiro", assignee: "Clark", reason: "Certidão vencida", date: "2026-10-22", status: "in_review" },
  { id: "3", process: "OBR-2024-015", department: "Jurídico", assignee: "Bruce", reason: "Assinatura ausente", date: "2026-10-21", status: "rejected" },
  { id: "4", process: "OBR-2024-016", department: "Engenharia", assignee: "Diana", reason: "Medição divergente", date: "2026-10-20", status: "awaiting_correction" },
  { id: "5", process: "OBR-2024-017", department: "Fiscal", assignee: "Barry", reason: "Nota fiscal pendente", date: "2026-10-20", status: "new_version_sent" },
  { id: "6", process: "OBR-2024-018", department: "Financeiro", assignee: "Clark", reason: "Documento ilegível", date: "2026-10-19", status: "approved" },
  { id: "7", process: "OBR-2024-019", department: "Jurídico", assignee: "Bruce", reason: "Certidão vencida", date: "2026-10-18", status: "in_review" },
  { id: "8", process: "OBR-2024-020", department: "Engenharia", assignee: "Diana", reason: "Assinatura ausente", date: "2026-10-17", status: "awaiting_correction" },
  { id: "9", process: "OBR-2024-021", department: "Fiscal", assignee: "Barry", reason: "Medição divergente", date: "2026-10-16", status: "rejected" },
  { id: "10", process: "OBR-2024-022", department: "Financeiro", assignee: "Clark", reason: "Nota fiscal pendente", date: "2026-10-15", status: "new_version_sent" },
  { id: "11", process: "OBR-2024-023", department: "Engenharia", assignee: "Diana", reason: "Documento ilegível", date: "2026-10-14", status: "in_review" },
  { id: "12", process: "OBR-2024-024", department: "Jurídico", assignee: "Bruce", reason: "Certidão vencida", date: "2026-10-13", status: "approved" },
];

export const MOCK_USERS: UserRecord[] = [
  { id: "1", name: "Clark da Silva Ferreira", department: "Financeiro", role: "admin", status: "active", lastAccessAt: "2026-09-08" },
  { id: "2", name: "Maria Oliveira Souza", department: "Jurídico", role: "analyst", status: "active", lastAccessAt: "2026-09-07" },
  { id: "3", name: "Carlos Mendes Pereira", department: "Engenharia", role: "inspector", status: "inactive", lastAccessAt: "2026-09-05" },
  { id: "4", name: "Ana Costa Alves", department: "Fiscal", role: "analyst", status: "active", lastAccessAt: "2026-09-09" },
  { id: "5", name: "João Silva Pereira", department: "Engenharia", role: "supervisor", status: "inactive", lastAccessAt: "2026-09-06" },
  { id: "6", name: "Paulo Chaves", department: "Financeiro", role: "admin", status: "active", lastAccessAt: "2026-09-09" },
  { id: "7", name: "Beatriz Lima Rocha", department: "Jurídico", role: "analyst", status: "active", lastAccessAt: "2026-09-04" },
  { id: "8", name: "Rafael Gomes Nunes", department: "Fiscal", role: "inspector", status: "active", lastAccessAt: "2026-09-03" },
  { id: "9", name: "Juliana Martins Dias", department: "Financeiro", role: "supervisor", status: "active", lastAccessAt: "2026-09-02" },
  { id: "10", name: "Lucas Ribeiro Castro", department: "Engenharia", role: "inspector", status: "inactive", lastAccessAt: "2026-08-28" },
  { id: "11", name: "Fernanda Araújo Melo", department: "Jurídico", role: "admin", status: "active", lastAccessAt: "2026-09-01" },
  { id: "12", name: "Gabriel Teixeira Lopes", department: "Fiscal", role: "analyst", status: "active", lastAccessAt: "2026-08-30" },
];

export const MOCK_AUDIT_LOGS: AuditRecord[] = [
  { id: "1", action: "approval", actor: "João Silva", process: "OBR-2026-042", document: "Certidão Federal", work: "Reforma Escola Central", occurredAt: getPeriodDateTime(0, "11:05") },
  { id: "2", action: "rejection", actor: "Maria Oliveira", process: "OBR-2026-042", document: "CNDT", work: "Reforma Escola Central", occurredAt: getPeriodDateTime(0, "10:40") },
  { id: "3", action: "correction_request", actor: "Maria Oliveira", process: "OBR-2026-031", document: "Contrato Social", work: "Pavimentação Rua A", occurredAt: getPeriodDateTime(0, "10:22") },
  { id: "4", action: "document_submission", actor: "Construtora Alfa", process: "OBR-2026-042", document: "Certidão Federal", work: "Reforma Escola Central", occurredAt: getPeriodDateTime(0, "10:17") },
  { id: "5", action: "process_creation", actor: "Ana Costa", process: "OBR-2026-042", work: "Reforma Escola Central", occurredAt: getPeriodDateTime(1, "09:02") },
  { id: "6", action: "data_change", actor: "Ana Costa", company: "Construtora Beta", occurredAt: getPeriodDateTime(1, "08:44") },
  { id: "7", action: "approval", actor: "Paulo Chaves", process: "OBR-2026-031", document: "FGTS", work: "Pavimentação Rua A", occurredAt: getPeriodDateTime(3, "14:10") },
  { id: "8", action: "document_submission", actor: "Bravo Engenharia", process: "OBR-2026-031", document: "CNDT", work: "Pavimentação Rua A", occurredAt: getPeriodDateTime(5, "10:02") },
  { id: "9", action: "rejection", actor: "Carlos Mendes", process: "OBR-2026-042", document: "Contrato Social", work: "Reforma Escola Central", occurredAt: getPeriodDateTime(12, "09:15") },
  { id: "10", action: "correction_request", actor: "Maria Oliveira", process: "OBR-2026-042", document: "FGTS", work: "Reforma Escola Central", occurredAt: getPeriodDateTime(18, "15:50") },
  { id: "11", action: "process_creation", actor: "Paulo Chaves", process: "OBR-2026-031", work: "Pavimentação Rua A", occurredAt: getPeriodDateTime(25, "10:40") },
  { id: "12", action: "data_change", actor: "Ana Costa", company: "Construtora Alfa", occurredAt: getPeriodDateTime(45, "08:55") },
];

export const MOCK_REPORTS: ReportRecord[] = [
  { id: "1", name: "Documentos - Reforma Escola Central", type: "work_documents", generatedBy: "Ana Ferreira", generatedAt: "2026-10-22", status: "ready" },
  { id: "2", name: "Obras por período - OUT/2026", type: "works_by_period", generatedBy: "Carlos Mendes", generatedAt: "2026-10-21", status: "ready" },
  { id: "3", name: "Documentos por período - Data de envio", type: "documents_by_period", generatedBy: "Beatriz Lima", generatedAt: "2026-10-19", status: "ready" },
  { id: "4", name: "Documentos - Obra USB", type: "work_documents", generatedBy: "Diego Santos", generatedAt: "2026-10-15", status: "error" },
  { id: "5", name: "Obras por período - OUT/2026", type: "works_by_period", generatedBy: "Rafael Peixe", generatedAt: "2026-10-22", status: "ready" },
  { id: "6", name: "Documentos - Obra HTC", type: "work_documents", generatedBy: "Alan Júnior", generatedAt: "2026-10-22", status: "error" },
];

export const MOCK_PROCESSES: Process[] = [
  {
    id: "1",
    work: "Reforma Escola Central",
    documents: [
      { id: "1", name: "Contrato Social", status: "approved" },
      { id: "2", name: "Certidão Federal", status: "in_review" },
      { id: "3", name: "Certidão Estadual", status: "pending" },
      { id: "4", name: "FGTS", status: "awaiting_correction" },
      { id: "5", name: "CNDT", status: "rejected" },
      { id: "6", name: "Balanço Patrimonial", status: "pending" },
    ],
    history: [
      { id: "1", type: "process_created", title: "Processo criado", author: "João Silva (Controladoria)", occurredAt: "2026-08-21T09:12", status: "approved" },
      { id: "2", type: "certificate_sent", title: "Certidão Federal enviada", author: "Construtora JDA LTDA", occurredAt: "2026-08-21T16:42", status: "sent" },
      { id: "3", type: "fgts_sent", title: "FGTS enviado", author: "Construtora JBA LTDA", occurredAt: "2026-08-22T10:18", status: "sent" },
      { id: "4", type: "correction_requested", title: "Setor de Engenharia solicitou correção", author: "Valdir Santiago (Engenharia)", occurredAt: "2026-08-22T08:35", status: "correction" },
      { id: "5", type: "documents_approved", title: "Setor Jurídico aprovou documentos", author: "Caroline Andrade (Jurídico)", occurredAt: "2026-08-23T15:14", status: "approved" },
    ],
  },
  {
    id: "2",
    work: "Pavimentação Rua A",
    documents: [
      { id: "1", name: "Contrato Social", status: "approved" },
      { id: "2", name: "Certidão Federal", status: "approved" },
      { id: "3", name: "Certidão Estadual", status: "in_review" },
      { id: "4", name: "Certidão Municipal", status: "pending" },
      { id: "5", name: "FGTS", status: "awaiting_correction" },
      { id: "6", name: "CNDT", status: "approved" },
      { id: "7", name: "Balanço Patrimonial", status: "rejected" },
      { id: "8", name: "Alvará de Construção", status: "pending" },
    ],
    history: [
      { id: "1", type: "process_created", title: "Processo criado", author: "João Silva (Controladoria)", occurredAt: "2026-08-18T10:05", status: "approved" },
    ],
  },
  {
    id: "3",
    work: "Construção UBS",
    documents: [
      { id: "1", name: "Contrato Social", status: "in_review" },
      { id: "2", name: "Certidão Federal", status: "approved" },
      { id: "3", name: "Certidão Estadual", status: "approved" },
      { id: "4", name: "FGTS", status: "pending" },
      { id: "5", name: "CNDT", status: "pending" },
      { id: "6", name: "Balanço Patrimonial", status: "approved" },
    ],
    history: [
      { id: "1", type: "process_created", title: "Processo criado", author: "João Silva (Controladoria)", occurredAt: "2026-08-19T14:30", status: "approved" },
    ],
  },
];