import UserRepository from "../repositories/user.repository.js";
import { createToken } from "../utils/jwt.js";
import { sendMail } from "../utils/mailer.js";
import { hashPassword, comparePassword } from "../utils/bcrypt.js";
import jwt from "jsonwebtoken";

const repo = new UserRepository();

export default class AuthService {

  async login({ email, password }) {
    const user = await repo.getByEmail(email);

    if (!user) throw new Error("Usuario no existe");

    const isValid = comparePassword(password, user.password);

    if (!isValid) throw new Error("Password incorrecta");

    const token = createToken({
      id: user._id,
      email: user.email,
      role: user.role
    });

    return { token };
  }

  async recoverPassword(email) {
    const user = await repo.getByEmail(email);

    if (!user) throw new Error("Usuario no existe");

    const token = createToken({ email }, "1h");

    await sendMail(user.email, token);
  }

  async resetPassword(token, newPassword) {
    try {
      const decoded = jwt.verify(token, "secret");

      const user = await repo.getByEmail(decoded.email);

      if (!user) throw new Error("Usuario no existe");

      // evitar misma contraseña
      if (comparePassword(newPassword, user.password)) {
        throw new Error("No puede repetir contraseña");
      }

      user.password = hashPassword(newPassword);

      await user.save();

    } catch (error) {
      throw new Error("Token inválido o expirado");
    }
  }
}