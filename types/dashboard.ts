export type StatColor = "blue" | "purple" | "orange" | "green" | "red";

export type DashboardStat = {
    id: string;
    value: number;
    label: string;
    color: StatColor;
};

export type PendingAnalysis = {
    id: string;
    processId: string;
    work: string;
    document: string;
    company: string;
    sentAt: string;
};