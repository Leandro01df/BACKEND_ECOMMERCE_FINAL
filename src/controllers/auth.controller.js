import AuthService from "../services/auth.service.js";
import UserDTO from "../dto/user.dto.js";

const service = new AuthService();

export const login = async (req, res) => {
  try {
    const result = await service.login(req.body);
    res.json(result);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const current = (req, res) => {
  const user = new UserDTO(req.user);
  res.json(user);
};

export const recoverPassword = async (req, res) => {
  try {
    const { email } = req.body;

    await service.recoverPassword(email);

    res.json({ message: "Email enviado" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    await service.resetPassword(token, password);

    res.json({ message: "Password actualizada" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};