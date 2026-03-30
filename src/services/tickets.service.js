import CartRepository from "../repositories/cart.repository.js";
import ProductRepository from "../repositories/product.repository.js";
import TicketRepository from "../repositories/ticket.repository.js";
import { generateCode } from "../utils/generateCode.js";

const cartRepo = new CartRepository();
const productRepo = new ProductRepository();
const ticketRepo = new TicketRepository();

export default class TicketService {

  async purchase(cartId, userEmail) {
    const cart = await cartRepo.getById(cartId);

    let total = 0;
    let productsNotAvailable = [];

    for (const item of cart.products) {
      const product = await productRepo.getById(item.product._id);

      if (product.stock >= item.quantity) {
        product.stock -= item.quantity;
        await product.save();

        total += product.price * item.quantity;
      } else {
        productsNotAvailable.push(item);
      }
    }

    // actualizar carrito con productos no comprados
    cart.products = productsNotAvailable;
    await cartRepo.update(cartId, cart);

    // generar ticket si hubo compra
    if (total > 0) {
      const ticket = await ticketRepo.create({
        code: generateCode(),
        purchase_datetime: new Date(),
        amount: total,
        purchaser: userEmail
      });

      return { ticket, productsNotAvailable };
    }

    return { message: "No se pudo completar la compra", productsNotAvailable };
  }
}