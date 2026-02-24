import mongoose from 'mongoose';
import express from 'express';
import dotenv from 'dotenv';

import authRouter from './auth/auth.controller.js';
import usersRouter from './users/users.controller.js';
import ticketsRouter from './tickets/tickets.controller.js';
import ticketCommentRouter from './ticket_comments/ticket_comments.controller.js';

dotenv.config();

const app = express();

mongoose.connect(process.env.DATABASE_URL).then(()=>console.log("Database connected..."));

app.use(express.json());

app.use('/auth',authRouter);
app.use('/users',usersRouter);
app.use('/tickets',ticketsRouter);
app.use('/',ticketCommentRouter);

app.listen(process.env.PORT_NUMBER, ()=>console.log("Server started at port 3000.."))