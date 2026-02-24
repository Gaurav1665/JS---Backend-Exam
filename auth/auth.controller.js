import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import users from '../users/users.model.js';


const router = express.Router();


router.post("/login", async (req, res)=>{
    const { email, password } = req.body;

    if (!email || !password) return res.status(400).json({ message: "Email and password are required" });

    const userExists = await users.findOne({ email });
    if (!userExists) return res.status(401).json({ message: "Invalid credentials" });

    const check = await bcrypt.compare(password, userExists.password);
    if(!check) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
        { user: userExists },
        process.env.JWT_KEY,
        { expiresIn: 604800 }
    );
    return res.status(200).json({ token });
})

export default router;