export type StatColor = "blue" | "purple" | "orange" | "green";

export type DashboardStat = {
    id: string;
    value: number;
    label: string;
    color: StatColor;
};

export type PendingAnalysis = {
    id: string;
    work: string;
    document: string;
    company: string;
    // data no formato iso (AAAA-MM-DD)
    sentAt: string;
};