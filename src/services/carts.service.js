import CartRepository from "../repositories/cart.repository.js";

const repo = new CartRepository();

export default class CartService {

  async createCart() {
    return await repo.create();
  }

  async addProduct(cid, pid) {
    const cart = await repo.getById(cid);

    cart.products.push({ product: pid, quantity: 1 });

    return await repo.update(cid, cart);
  }
}