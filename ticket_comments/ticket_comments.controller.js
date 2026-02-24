import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import tickets from '../tickets/tickets.model.js';
import ticketComments from '../ticket_comments/ticket_comments.model.js';
import users from '../users/users.model.js';
import isAuthenticated from './ticket_comments.middleware.js';

const router = express.Router();

router.get("/ticket/:id/comments", isAuthenticated(['MANAGER', 'SUPPORT', 'USER']), async (req, res) => {
    try {
        const ticketId = req.params.id;

        const commentsList = await ticketComments.find({ ticket_id: ticketId });

        return res.status(200).json( commentsList );
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
});

router.post("/ticket/:id/comments", isAuthenticated(['MANAGER', 'SUPPORT', 'USER']), async (req, res) => {
    try {
        const { comment } = req.body;
        const ticketId = req.params.id;

        if (!comment) return res.status(400).json({ message: "Comment is required" });

        const user = await users.findOne({ _id: req.user.user._id });
        const ticket = await tickets.findOne({ _id: ticketId });

        const newComment = await ticketComments.create({
            ticket_id: ticket,
            user_id: user,
            comment,
        });

        return res.status(201).json( newComment );
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
});

router.patch("/comments/:id", isAuthenticated(['MANAGER']), async (req, res) => {
    try {
        const { comment } = req.body;
        const commentId = req.params.id;

        const updatedComment = await ticketComments.findByIdAndUpdate(
            { _id: commentId },
            { comment },
        );

        console.log(!updatedComment);
        

        if (!updatedComment) return res.status(404).json({ error: "Comment not found" });

        return res.status(200).json( updatedComment );
    } catch (e) {
        return res.status(501).json({ error: e.message });
    }
});

router.delete("/comments/:id", isAuthenticated(['MANAGER']), async (req, res) => {
    try {
        const commentId = req.params.id;

        const deletedComment = await ticketComments.findByIdAndDelete({ _id: commentId });

        if (!deletedComment) return res.status(404).json({ message: "Comment not found" });

        return res.status(200).json({ message: "Comment deleted successfully" });
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
});

export default router;