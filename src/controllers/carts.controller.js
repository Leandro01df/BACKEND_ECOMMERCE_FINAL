import CartService from "../services/carts.service.js";

const service = new CartService();

export const createCart = async (req, res) => {
  const cart = await service.createCart();
  res.json(cart);
};

export const addProduct = async (req, res) => {
  const { cid, pid } = req.params;

  const result = await service.addProduct(cid, pid);

  res.json(result);
};