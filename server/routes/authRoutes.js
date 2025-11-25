import express from 'express'
import { logout, login, register } from '../controllers/authController.js';
import jwt from "jsonwebtoken";
const authRouter= express.Router();

authRouter.post('/register',register);
authRouter.post('/login',login);
authRouter.post('/logout',logout);

export default authRouter ;