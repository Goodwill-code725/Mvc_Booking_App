import express from 'express';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const prisma = new PrismaClient();

// Middleware to parse JSON requests
app.use(express.json());

// Basic route to confirm the server is running
app.get('/', (req, res) => {
    res.send('Express server is running!');
});

// POST route to handle booking from /mvcapp/userbooking/alumni
app.post('/mvcapp/userbooking/alumni', async (req, res) => {
    const { firstName, lastName, checkInDate, checkOutDate, phoneNumber, amount, receiptImages } = req.body;
    console.log('Incoming data:', req.body); // Add this to log the incoming data

    try {
        const booking = await prisma.bookingrq.create({
            data: {
                firstname: firstName,
                lastname: lastName,
                checkin: new Date(checkInDate),
                checkout: new Date(checkOutDate),
                phonenumber_int: parseInt(phoneNumber),
                amount: parseInt(amount),
                receipts: {
                    create: receiptImages.map(uri => ({ fileUrl: uri })),
                },
            },
        });
        res.status(201).json(booking);
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({ error: 'Error creating booking' });
    }
});


// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
