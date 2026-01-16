import express from "express";
import Expense from "../models/Expense.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/analysis", protect, async (req, res) => {
  const expenses = await Expense.find({ userId: req.userId });

  if (expenses.length === 0) {
    return res.json({ alerts: [], summary: {} });
  }

  const categoryTotals = {};
  expenses.forEach(e => {
    categoryTotals[e.category] =
      (categoryTotals[e.category] || 0) + e.amount;
  });

  const alerts = [];

  for (const cat in categoryTotals) {
    const avg = categoryTotals[cat] / expenses.length;
    if (categoryTotals[cat] > avg * 1.7) {
      alerts.push(`⚠ High spending detected in ${cat}`);
    }
  }

  res.json({
    alerts,
    summary: categoryTotals
  });
});

export default router;
