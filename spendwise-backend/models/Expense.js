import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },

    // NEW FEATURES
    recurring: { type: Boolean, default: false },   // Rent / Netflix etc.
    note: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);
