import { injectable } from "inversify";
import { Logger } from "../domain/interfaces";
import winston from "winston";

@injectable()
export class WinstonLogger implements Logger {
    private logger: winston.Logger;

    constructor() {
        const transport = process.env.APP_ENV === "prod" 
            ? new winston.transports.File({ filename: 'app.log' })
            : new winston.transports.Console({ format: winston.format.colorize() });

        this.logger = winston.createLogger({ transports: [transport] });
    }

    info(msg: string) { this.logger.info(msg); }
    warn(msg: string) { this.logger.warn(msg); }
    error(msg: string) { this.logger.error(msg); }
}