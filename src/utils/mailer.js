import nodemailer from "nodemailer";
import { config } from "../config/env.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: config.MAIL_USER,
    pass: config.MAIL_PASS
  }
});

export const sendMail = async (to, token) => {
  const link = `http://localhost:3000/reset?token=${token}`;

  await transporter.sendMail({
    to,
    subject: "Recuperar contraseña",
    html: `
      <h2>Recuperación de contraseña</h2>
      <p>Haz click en el botón para restablecer tu contraseña:</p>
      <a href="${link}">Restablecer contraseña</a>
      <p>Este enlace expira en 1 hora</p>
    `
  });
};