import { Router } from "express";
import { carts } from "../db/carts";
import { validateQuantity } from "./validation";

export const router = Router();

router.post("/cart/lines", async (req, res, next) => {
  try {
    const { productId, quantity } = req.body ?? {};
    const error = validateQuantity(quantity);
    if (error) return res.status(400).json({ error });
    const cart = await carts.addLine(req.session.cartId, String(productId), quantity);
    return res.status(201).json(cart);
  } catch (err) {
    return next(err);
  }
});

router.patch("/cart/lines/:lineId", async (req, res, next) => {
  try {
    const error = validateQuantity(req.body?.quantity);
    if (error) return res.status(400).json({ error });
    const cart = await carts.setQuantity(req.session.cartId, req.params.lineId, req.body.quantity);
    return res.json(cart);
  } catch (err) {
    return next(err);
  }
});
