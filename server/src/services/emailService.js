import nodemailer from "nodemailer";
import env from "../config/env.js";

const transporter = nodemailer.createTransport({
  host: env.smtpHost,
  port: env.smtpPort,
  secure: env.smtpPort === 465,
  auth: {
    user: env.smtpUser,
    pass: env.smtpPass
  }
});

export const sendMail = async ({ to, subject, html }) => {
  if (!env.smtpHost) {
    return;
  }

  await transporter.sendMail({
    from: env.fromEmail,
    to,
    subject,
    html
  });
};
