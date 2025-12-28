import { describe, it, expect, vi, beforeEach } from "vitest";
import { ReportController } from "./controller"; // ajuste o path conforme seu projeto
import { Request, Response } from "express";
import { InvalidReportSizeError } from "../domain/interfaces";

describe("ReportController (Unidade)", () => {
    let controller: ReportController;
    let mockService: any;
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;

    beforeEach(() => {
        mockService = {
            generateAndSend: vi.fn()
        };
        controller = new ReportController(mockService);

        mockRes = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn().mockReturnThis(),
            send: vi.fn().mockReturnThis()
        };
    });

    it("deve retornar status 400 se o email nao for fornecido", async () => {
        mockReq = { params: { n: "5" }, query: {} }; // sem email

        await controller.handle(mockReq as Request, mockRes as Response);

        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({ 
            error: expect.stringContaining("obrigatório") 
        }));
    });

    it("deve retornar status 400 se o dominio lancar InvalidReportSizeError", async () => {
        mockReq = { params: { n: "15" }, query: { email: "teste@email.com" } };
        mockService.generateAndSend.mockRejectedValue(new InvalidReportSizeError());

        await controller.handle(mockReq as Request, mockRes as Response);

        expect(mockRes.status).toHaveBeenCalledWith(400);
    });

    it("deve retornar status 500 se ocorrer um erro generico", async () => {
        mockReq = { params: { n: "5" }, query: { email: "teste@email.com" } };
        mockService.generateAndSend.mockRejectedValue(new Error("Database down"));

        await controller.handle(mockReq as Request, mockRes as Response);

        expect(mockRes.status).toHaveBeenCalledWith(500);
        expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({ 
            error: "Erro interno ao processar relatório." 
        }));
    });
});