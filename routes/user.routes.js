import express from 'express'
import { createUser, deleteUser, getAllUsers, getUserById, updateUser } from '../controllers/user.controller.js';
import { validateRequest } from '../middlewares/validateMiddleware.js';
import { createUserSchema, updateUserSchema } from '../validators/userValidator.js';

const router = express.Router()

router.get('/user', getAllUsers);
router.post('/user', validateRequest(createUserSchema), createUser);
router.get('/user/:id', getUserById);
router.put('/user/:id', validateRequest(updateUserSchema), updateUser);
router.delete('/user/:id', deleteUser);

export default router