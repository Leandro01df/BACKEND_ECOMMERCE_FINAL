import Cart from "./models/cart.model.js";

export default class CartDAO {

  async getById(id) {
    return await Cart.findById(id);
  }

  async create() {
    return await Cart.create({ products: [] });
  }

  async update(id, data) {
    return await Cart.findByIdAndUpdate(id, data, { new: true });
  }
}