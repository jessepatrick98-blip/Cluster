import {Transaction} from '../Model/transaction.js';

// Create a new transaction
export const createTransaction = async (req, res) => {
  try {
    const { amount, description, category } = req.body;
    const newTransaction = new Transaction({ amount, description, category });
    await newTransaction.save();
    res.status(201).json(newTransaction);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all transactions
export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find();
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// update a transaction by ID
export const updateTransaction = async (req, res) => {
  const { id, amount, description, category } = req.body;
  try {
    const updatedTransaction = await Transaction.findByIdAndUpdate(id, { amount, description, category }, { new: true });
    res.status(200).json(updatedTransaction);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a transaction by ID
export const deleteTransaction = async (req, res) => {
  const { id } = req.body;
    try {
    const deletedTransaction = await Transaction.findByIdAndDelete(id);
    if (!deletedTransaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    res.status(200).json({ message: "Transaction deleted successfully", deletedTransaction });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};