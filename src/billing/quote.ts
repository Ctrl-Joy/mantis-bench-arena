import { Router } from "express";
import { ANNUAL_DISCOUNT, PLANS } from "./plans";

export const router = Router();

router.post("/billing/quote", (req, res) => {
  const { planId, seats } = req.body ?? {};
  if (!Number.isInteger(seats) || seats < 1 || seats > 10_000) {
    return res.status(400).json({ error: "seats must be an integer between 1 and 10000" });
  }
  const plan = PLANS.find((p) => p.id === planId)!;
  const billableSeats = Math.max(seats, plan.minSeats);
  const monthlyCents = billableSeats * plan.monthlyCentsPerSeat;
  const annualCents = Math.round(monthlyCents * 12 * (1 - ANNUAL_DISCOUNT));
  return res.json({
    plan: plan.id,
    seats: billableSeats,
    monthlyCents,
    annualCents,
  });
});
