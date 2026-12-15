export type MeasurementWork = {
    id: string;
    title: string;
};

export type Measurement = {
    id: string;
    number: number;
    work: MeasurementWork;
    date: string;
    accumulatedValue: number;
}