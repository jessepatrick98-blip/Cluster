import express from 'express';
import { createTransaction, getTransactions, updateTransaction, deleteTransaction } from '../Controller/transactionController.js';


const router = express.Router();

router.post('/create-transaction', createTransaction);
router.get('/get-transaction', getTransactions);
router.put('/update-transaction', updateTransaction);
router.delete('/delete-transaction', deleteTransaction);

export default router;