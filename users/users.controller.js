import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import users from './users.model.js'
import roles from '../roles/roles.model.js'
import isAuthenticated from './users.middleware.js';

const router = express.Router();

router.get("/", isAuthenticated(['MANAGER']) , async (req, res)=>{
    try{
        const userList = await users.find({});
        return res.status(200).json({ userList })
    } catch (e){
        return res.status(500).json({ error: e })
    }
})

router.post("/", isAuthenticated(['MANAGER']) , async (req, res)=>{
    try{
        const { name, email, password, role } = req.body;

        if (!name || !email || !password || !role) return res.status(400).json({ message: "All fields are required" });

        const existingUser = await users.findOne({ email });
        if (existingUser) return res.status(409).json({ message: "User already exists" });

        const roleDoc = await roles.findOne({ name: role });
        console.log(role);
        
        if (!roleDoc) return res.status(400).json({ message: "Invalid role" });

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = await users.create({
            name,
            email,
            password: hashedPassword,
            role_id: roleDoc
        });

        return res.status(201).json(newUser);
    } catch (e){
        return res.status(500).json({ error: e })
    }
})

export default router;