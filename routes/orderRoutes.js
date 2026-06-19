import express from 'express';
import { createOrder, getOrderDetails } from '../controllers/orderController.js';

const router = express.Router();

router.post('/', createOrder);
router.get('/:id', getOrderDetails);

export default router;
