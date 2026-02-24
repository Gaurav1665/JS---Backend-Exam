import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import roles from './../roles/roles.model.js'


const isAuthenticated = (allowedRoles) => async (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: "No token provided" });
    }

    try {
        var decoded = jwt.verify(token, process.env.JWT_KEY);
        req.user = decoded;

        if(req.user) {
            const userRole = await roles.findById(req.user.user.role_id);
            if (userRole && allowedRoles.indexOf(userRole.name) !== -1) next();
            else res.status(403).send({error: "Forbidden"});
        } else {
            res.status(401).send({error: "unauthorized"});
        }
    } catch (error) {
        console.log(error);
        res.status(401).send({error: "Invalid token"});
    }
};


export default isAuthenticated;