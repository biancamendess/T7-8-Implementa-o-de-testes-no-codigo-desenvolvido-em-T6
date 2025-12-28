import "dotenv/config";
import express from "express";
import { container } from "./di/container";
import { TYPES } from "./di/types";
import { ReportService } from "./domain/report-service";
import { InvalidReportSizeError } from "./domain/interfaces";

const app = express();

app.get("/relatorio/:n", async (req, res) => {
    const { n } = req.params;
    const { email } = req.query;

    if (!email) return res.status(400).send("Email obrigatório");

    try {
        const service = container.get<ReportService>(TYPES.ReportService);
        await service.generateAndSend(email as string, parseInt(n));
        res.send("Relatório enviado com sucesso");
    } catch (error) {
        if (error instanceof InvalidReportSizeError) return res.status(400).send(error.message);
        res.status(500).send("Erro interno");
    }
});

app.listen(process.env.APP_PORT, () => console.log(`Rodando na porta ${process.env.APP_PORT}`));