import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import tickets from './tickets.model.js'
import ticketComments from '../ticket_comments/ticket_comments.model.js'
import ticketStatusLogs from '../ticket_status_logs/ticket_status_logs.model.js'
import users from '../users/users.model.js'
import roles from '../roles/roles.model.js'
import isAuthenticated from './tickets.middleware.js';

const router = express.Router();

router.get("/", isAuthenticated(['MANAGER', 'SUPPORT', 'USER']), async (req, res) => {
    try {
        const userRole = await roles.findById(req.user.user.role_id);
        let query = {};

        if (userRole.name === 'SUPPORT') query.assigned_to = req.user.user._id;

        const ticketList = await tickets.find(query)
        return res.status(200).json({ tickets: ticketList });
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
});

router.post("/", isAuthenticated(['MANAGER', 'USER']), async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        if (!title || !description) return res.status(400).json({ message: "Title and description are required" });

        const user = await users.findOne({ _id: req.user.user._id });

        const newTicket = await tickets.create({
            title,
            description,
            priority,
            created_by: user,
            assigned_to: user
        });

        return res.status(201).json( newTicket );
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
});

router.patch("/:id/assign", isAuthenticated(['MANAGER', 'SUPPORT']), async (req, res) => {
    try {
        const { userId } = req.body;
        const ticketId = req.params.id;

        if (!userId) return res.status(400).json({ message: "assigned_to is required" });

        const assignedUser = await users.findById(userId);
        if (!assignedUser) return res.status(404).json({ message: "Assigned user not found" });

        const userRole = await roles.findById(assignedUser.role_id);
        if (userRole.name !== 'SUPPORT') return res.status(400).json({ message: "Can only assign to SUPPORT users" });

        const updatedTicket = await tickets.findByIdAndUpdate(
            ticketId,
            { assigned_to: assignedUser },
            { new: true }
        )

        if (!updatedTicket) return res.status(404).json({ message: "Ticket not found" });

        return res.status(200).json({ ticket: updatedTicket });
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
});

router.patch("/:id/status", isAuthenticated(['MANAGER', 'SUPPORT']), async (req, res) => {
    try {
        const { status } = req.body;
        const ticketId = req.params.id;

        const ticket = await tickets.findById(ticketId);
        if (!ticket) return res.status(404).json({ message: "Ticket not found" });

        await ticketStatusLogs.create({
            ticket_id: ticketId,
            old_status: ticket.status,
            new_status: status,
            changed_by: req.user._id
        });

        const updatedTicket = await tickets.findByIdAndUpdate(
            ticketId,
            { status },
            { new: true }
        );

        return res.status(200).json({ ticket: updatedTicket });
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
});

router.delete("/:id", isAuthenticated(['MANAGER']), async (req, res) => {
    try {
        const ticketId = req.params.id;

        await ticketComments.deleteMany({ ticket_id: ticketId });

        await ticketStatusLogs.deleteMany({ ticket_id: ticketId });

        const deletedTicket = await tickets.findByIdAndDelete(ticketId);

        if (!deletedTicket) return res.status(404).json({ message: "Ticket not found" });

        return res.status(200).json({ message: "Ticket deleted successfully" });
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
});

export default router;