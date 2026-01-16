import express from "express";
import Expense from "../models/Expense.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ADD EXPENSE */
router.post("/", protect, async (req, res) => {
  const expense = await Expense.create({
    ...req.body,
    userId: req.userId
  });
  res.json(expense);
});

/* GET ALL EXPENSES */
router.get("/", protect, async (req, res) => {
  const data = await Expense.find({ userId: req.userId }).sort({ createdAt: -1 });
  res.json(data);
});

/* TODAY / MONTH / YEAR FOOTER STATS */
router.get("/stats/:type", protect, async (req, res) => {
  const { type } = req.params;
  const now = new Date();
  let startDate;

  if (type === "today")
    startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  else if (type === "month")
    startDate = new Date(now.getFullYear(), now.getMonth(), 1);
  else
    startDate = new Date(now.getFullYear(), 0, 1);

  const data = await Expense.find({
    userId: req.userId,
    createdAt: { $gte: startDate }
  });

  const total = data.reduce((a, b) => a + b.amount, 0);

  res.json({ total, count: data.length });
});

export default router;
