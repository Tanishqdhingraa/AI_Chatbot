import express from 'express'
import { loginuser } from '../controllers/usercontrollers.js';

const router = express.Router();

router.post("/login",loginuser)



export default router;