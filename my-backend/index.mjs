import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

// Middleware to parse JSON requests
app.use(express.json());

// Basic route to confirm the server is running
app.get('/', (req, res) => {
    res.send('Express server is running!');
});

// POST route to book a room
app.post('/api/book-room', async (req, res) => {
    const { firstName, lastName, checkInDate, checkOutDate, phoneNumber, amount, receiptImages } = req.body;

    try {
        const booking = await prisma.booking.create({
            data: {
                firstName,
                lastName,
                checkInDate: new Date(checkInDate), // Convert to Date object
                checkOutDate: new Date(checkOutDate), // Convert to Date object
                phoneNumber,
                amount: parseFloat(amount), // Ensure amount is a float
                receiptImages: {
                    create: receiptImages.map(uri => ({ uri })), // Create ReceiptImage records with the provided URIs
                },
            },
        });
        res.status(201).json(booking); // Send back the created booking
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error creating booking' }); // Error handling
    }
});

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
