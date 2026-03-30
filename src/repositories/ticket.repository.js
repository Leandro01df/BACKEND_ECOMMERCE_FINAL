import TicketDAO from "../dao/mongo/ticket.dao.js";

const dao = new TicketDAO();

export default class TicketRepository {
  create(data) {
    return dao.create(data);
  }
}