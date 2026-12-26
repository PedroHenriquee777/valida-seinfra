export type WorkStatus = "completed" | "in_progress" | "paused";

export type WorkCompany = {
    id: string;
    name: string;
};

export type Work = {
    id: string;
    code: string;
    title: string;
    company: WorkCompany;
    status: WorkStatus;
    createdAt: string;
};
