import { Request, Response } from "express";
import { injectable, inject } from "inversify";
import { TYPES } from "../di/types";
import { ReportService } from "../domain/report-service";
import { InvalidReportSizeError } from "../domain/interfaces";

@injectable()
export class ReportController {
    constructor(
        @inject(TYPES.ReportService) private reportService: ReportService
    ) {}

    async handle(req: Request, res: Response) {
        const { n } = req.params;
        const { email } = req.query;

        if (!email) {
            return res.status(400).json({ error: "O parâmetro 'email' é obrigatório." });
        }

        try {
            const count = parseInt(n);
            await this.reportService.generateAndSend(email as string, count);
            
            return res.status(200).json({ message: "Relatório enviado com sucesso." });
        } catch (error) {
            if (error instanceof InvalidReportSizeError) {
                return res.status(400).json({ error: error.message });
            }

            return res.status(500).json({ error: "Erro interno ao processar relatório." });
        }
    }
}