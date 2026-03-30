export default class TicketDTO {
  constructor(ticket) {
    this.code = ticket.code;
    this.amount = ticket.amount;
    this.date = ticket.purchase_datetime;
  }
}