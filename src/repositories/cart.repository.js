import CartDAO from "../dao/mongo/cart.dao.js";

const dao = new CartDAO();

export default class CartRepository {

  getById(id) {
    return dao.getById(id);
  }

  create() {
    return dao.create();
  }

  update(id, data) {
    return dao.update(id, data);
  }
}