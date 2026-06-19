import express from 'express';
import { getUserDetails, registerUser } from '../controllers/userController.js';

const router = express.Router();

router.post('/register', registerUser);
router.get('/:id', getUserDetails);

export default router;
