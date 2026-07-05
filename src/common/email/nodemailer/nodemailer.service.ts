import nodemailer, { Transporter } from "nodemailer";
import { IMailProvider } from "../mail.interface";
import { SEND_EMAIL_PASS, SEND_EMAIL_USER } from "../../../config";

interface NodeMailerConfig {
  service: string;
  host: string;
  port: number;
  auth: {
    user: string;
    pass: string;
  };
}

export class NodeMailerProvider implements IMailProvider {
  private readonly transporter: Transporter;

  constructor(config: NodeMailerConfig) {
    this.transporter = nodemailer.createTransport({
      service: config.service,
      host: config.host,
      port: config.port,
      auth: {
        user: config.auth.user,
        pass: config.auth.pass,
      },
    });
  }

  async send(to: string, subject: string, html: string) {
    this.transporter.sendMail({ to, subject, html });
  }
}
