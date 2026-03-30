import TicketService from "../services/tickets.service.js";

const service = new TicketService();

export const purchase = async (req, res) => {
  const { cid } = req.params;

  const result = await service.purchase(cid, req.user.email);

  res.json(result);
};