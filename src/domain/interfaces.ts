export interface Logger {
    info(msg: string): void;
    warn(msg: string): void;
    error(msg: string): void;
}

export interface Mailer {
    send(to: string, subject: string, body: string): Promise<void>;
}

export class InvalidReportSizeError extends Error {
    constructor() {
        super("Máximo 10 registros");
    }
}