import express from "express";
import mongoose from "mongoose";
import { config } from "./config/env.js";

import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/products.routes.js";
import cartRoutes from "./routes/carts.routes.js";
import ticketRoutes from "./routes/tickets.routes.js";

const app = express();

// middlewares
app.use(express.json());

// rutas
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/carts", cartRoutes);
app.use("/api/tickets", ticketRoutes);

// conexión DB
mongoose.connect(config.MONGO_URL)
  .then(() => console.log("Mongo conectado"))
  .catch(err => console.log(err));

// levantar servidor
app.listen(config.PORT, () => {
  console.log(`Server running on port ${config.PORT}`);
});