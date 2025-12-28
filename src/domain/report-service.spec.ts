import { describe, it, expect, vi, beforeEach } from "vitest";
import { ReportService } from "./report-service";
import { Logger, Mailer, InvalidReportSizeError } from "./interfaces";

describe("ReportService (Unidade)", () => {
    let service: ReportService;
    let mockLogger: Logger;
    let mockMailer: Mailer;

    beforeEach(() => {
        // Criando implementações falsas (Mocks)
        mockLogger = {
            info: vi.fn(),
            warn: vi.fn(),
            error: vi.fn()
        };
        mockMailer = {
            send: vi.fn().mockResolvedValue(undefined)
        };

        // Injeção manual de dependência (DIP em ação)
        service = new ReportService(mockLogger, mockMailer);
    });

    it("deve lancar InvalidReportSizeError se n for maior que 10", async () => {
        await expect(service.generateAndSend("teste@email.com", 15))
            .rejects.toThrow(InvalidReportSizeError);
    });

    it("deve lancar InvalidReportSizeError se n for negativo", async () => {
        // Embora o requisito peça -5, a lógica atual só checa > 10. 
        // Idealmente você validaria n < 1 no código real também.
        await expect(service.generateAndSend("teste@email.com", -5))
            .rejects.toThrow(InvalidReportSizeError);
    });

    it("deve chamar o mailer.send com o email correto no cenário de sucesso", async () => {
        const emailDestino = "aluno@ufr.br";
        await service.generateAndSend(emailDestino, 5);

        expect(mockMailer.send).toHaveBeenCalledWith(
            emailDestino,
            expect.any(String),
            expect.any(String)
        );
        expect(mockLogger.info).toHaveBeenCalled();
    });
});