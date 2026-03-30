import ProductRepository from "../repositories/product.repository.js";

const repo = new ProductRepository();

export default class ProductService {
  getProducts() {
    return repo.getAll();
  }

  createProduct(data) {
    return repo.create(data);
  }

  updateProduct(id, data) {
    return repo.update(id, data);
  }

  deleteProduct(id) {
    return repo.delete(id);
  }
}