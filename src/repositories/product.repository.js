import ProductDAO from "../dao/mongo/product.dao.js";

const dao = new ProductDAO();

export default class ProductRepository {
  getAll() {
    return dao.getAll();
  }

  getById(id) {
    return dao.getById(id);
  }

  create(data) {
    return dao.create(data);
  }

  update(id, data) {
    return dao.update(id, data);
  }

  delete(id) {
    return dao.delete(id);
  }
}