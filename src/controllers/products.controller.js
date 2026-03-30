import ProductService from "../services/products.service.js";

const service = new ProductService();

export const getProducts = async (req, res) => {
  const data = await service.getProducts();
  res.json(data);
};

export const createProduct = async (req, res) => {
  const data = await service.createProduct(req.body);
  res.json(data);
};

export const updateProduct = async (req, res) => {
  const data = await service.updateProduct(req.params.id, req.body);
  res.json(data);
};

export const deleteProduct = async (req, res) => {
  await service.deleteProduct(req.params.id);
  res.json({ message: "Eliminado" });
};