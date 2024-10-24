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

// POST route to book a room
app.post('/api/book-room', async (req, res) => {
    const { firstname, lastname, checkin, checkout, phonenumber, amount, receiptImages } = req.body;

    try {
        const booking = await prisma.bookingrq.create({
            data: {
                firstname,
                lastname,
                checkin: new Date(checkin), 
                checkout: new Date(checkout),
                phonenumber: parseInt(phonenumber), 
                amount: parseInt(amount), 
                receipts: {
                    create: receiptImages.map(uri => ({ fileUrl: uri })), 
                },
            },
        });
        res.status(201).json(booking); // Send back the created booking
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error creating booking' }); 
    }
});

// Function to insert mock data into the database for testing
const insertMockData = async () => {
    const mockData = {
        firstname: "John",
        lastname: "Doe",
        checkin: new Date(), // Current date as check-in date
        checkout: new Date(Date.now() + 86400000), // Check-out date is 1 day later
        phonenumber: "1234567890", // Ensure this is a string
        amount: 150,
        receiptImages: [
            { fileUrl: "https://example.com/receipt1.jpg" },
            { fileUrl: "https://example.com/receipt2.jpg" }
        ],
    };

    try {
        const booking = await prisma.bookingrq.create({
            data: {
                firstname: mockData.firstname,
                lastname: mockData.lastname,
                checkin: mockData.checkin,
                checkout: mockData.checkout,
                phonenumber: mockData.phonenumber, // This must be a string
                amount: mockData.amount,
                receipts: {
                    create: mockData.receiptImages.map(img => ({ fileUrl: img.fileUrl })),
                },
            },
        });
        console.log('Mock booking created:', booking);
    } catch (error) {
        console.error('Error inserting mock data:', error);
    }
};



// Start the server and insert mock data
const PORT = process.env.PORT || 4000;
app.listen(PORT, async () => {
    await insertMockData(); 
});
