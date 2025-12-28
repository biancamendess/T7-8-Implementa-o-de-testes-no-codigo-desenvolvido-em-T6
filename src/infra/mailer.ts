import { injectable } from "inversify";
import { Mailer } from "../domain/interfaces";
import nodemailer from "nodemailer";

@injectable()
export class NodemailerMailer implements Mailer {
    async send(to: string, subject: string, body: string) {
        let transporter;

        if (process.env.APP_ENV === "dev") {
            const testAccount = await nodemailer.createTestAccount();
            transporter = nodemailer.createTransport({
                host: "smtp.ethereal.email",
                port: 587,
                secure: false,
                auth: {
                    user: testAccount.user,
                    pass: testAccount.pass
                }
            });
        } else {
            transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST,
                port: Number(process.env.SMTP_PORT),
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS
                }
            });
        }

        const info = await transporter.sendMail({
            from: '"Sistema de Relatórios" <sistema@exemplo.com>',
            to,
            subject,
            text: body
        });

        if (process.env.APP_ENV === "dev") {
            console.log("-----------------------------------------");
            console.log("E-MAIL DE TESTE ENVIADO!");
            console.log("URL de visualização: " + nodemailer.getTestMessageUrl(info));
            console.log("-----------------------------------------");
        }
    }
}