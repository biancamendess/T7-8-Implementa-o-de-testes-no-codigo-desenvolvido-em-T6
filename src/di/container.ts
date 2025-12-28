import "reflect-metadata";
import { Container } from "inversify";
import { TYPES } from "./types";
import { Logger, Mailer } from "../domain/interfaces";
import { ReportService } from "../domain/report-service";
import { WinstonLogger } from "../infra/logger";
import { NodemailerMailer } from "../infra/mailer";

const container = new Container();

container.bind<Logger>(TYPES.Logger).to(WinstonLogger).inSingletonScope();
container.bind<Mailer>(TYPES.Mailer).to(NodemailerMailer).inSingletonScope();
container.bind<ReportService>(TYPES.ReportService).to(ReportService);

export { container };