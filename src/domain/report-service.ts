import { injectable, inject } from "inversify";
import { TYPES } from "../di/types";
import { Logger, Mailer, InvalidReportSizeError } from "./interfaces";
import { faker } from "@faker-js/faker";

@injectable()
export class ReportService {
    constructor(
        @inject(TYPES.Logger) private logger: Logger,
        @inject(TYPES.Mailer) private mailer: Mailer
    ) {}

    async generateAndSend(email: string, n: number) {
        if (n > 10 || n <= 0) throw new InvalidReportSizeError();

        this.logger.info(`Iniciando relatório para ${email}`);
        
        const data = Array.from({ length: n }, () => ({
            nome: faker.person.fullName(),
            cidade: faker.location.city()
        }));

        await this.mailer.send(email, "Seu Relatório", JSON.stringify(data));
        this.logger.info("Relatório enviado com sucesso");
    }
}