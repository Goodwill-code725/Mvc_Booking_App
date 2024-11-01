import express from 'express';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const prisma = new PrismaClient();

// Middleware to parse JSON requests
app.use(express.json());

// Basic route to confirm the server is running
// get
// GET route to fetch all bookings
app.get('/mvcapp/userbooking', async (req, res) => {
    try {
        const bookings = await prisma.bookingrq.findMany({
            include: {
                receipts: true, // Include receipts related to the booking
            },
        });
        res.status(200).json(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ error: 'Error fetching bookings' });
    }
});

app.get('/', (req, res) => {
    res.send('Express server is running!');
});

app.get('/mvcapp/AdminBooking', async (req, res) => {
    try {
        const adminBookings = await prisma.adminBooking.findMany({
            include: {
                receipts: true, // Include receipts related to the admin bookings
            },
        });
        res.json(adminBookings);
    } catch (error) {
        console.error('Error fetching admin bookings:', error); // More detailed error logging
        res.status(500).json({ error: 'Internal server error', details: error.message });
    }
});

//combined fetch bookings for table
app.get('/mvcapp/combinedBookings', async (req, res) => {
    try {
        const adminBookings = await prisma.adminBooking.findMany({
            include: {
                receipts: true, // Include receipts if needed
            },
        });

        const userBookings = await prisma.bookingrq.findMany({
            include: {
                receipts: true, // Include receipts if needed
            },
        });

        // Combine both arrays
        const combinedBookings = [...adminBookings, ...userBookings];

        res.json(combinedBookings);
    } catch (error) {
        console.error('Error fetching combined bookings:', error);
        res.status(500).json({ error: 'Internal server error', details: error.message });
    }
});



//monthly report
// Add this to your Express server
app.get('/mvcapp/payments/:date', async (req, res) => {
    const { date } = req.params;
    
    try {
        const payments = await prisma.bookingrq.findMany({
            where: {
                checkin: new Date(date) // Assuming 'checkin' represents the payment date
            },
            include: {
                receipts: true,
            },
        });
        res.status(200).json(payments);
    } catch (error) {
        console.error('Error fetching payments:', error);
        res.status(500).json({ error: 'Error fetching payments' });
    }
});

// POST route to handle booking from /mvcapp/userbooking/alumni
app.post('/mvcapp/userbooking/alumni', async (req, res) => {
    // Include houseName in the destructuring
    const { firstName, lastName, checkInDate, checkOutDate, phoneNumber, amount, receiptImages, houseName } = req.body;
    console.log('Incoming data:', req.body); 
    
    // Check if houseName is provided
    if (!houseName) {
        return res.status(400).json({ error: 'House name is required' });
    }

    try {
        const booking = await prisma.bookingrq.create({
            data: {
                firstname: firstName,
                lastname: lastName,
                checkin: new Date(checkInDate),
                checkout: new Date(checkOutDate),
                phonenumber_int: parseInt(phoneNumber),
                amount: parseInt(amount),
                houseName,  // Use the houseName from the request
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
app.post('/mvcapp/userbooking/guesthouse', async (req, res) => {
    // Include houseName in the destructuring
    const { firstName, lastName, checkInDate, checkOutDate, phoneNumber, amount, receiptImages, houseName } = req.body;
    console.log('Incoming data:', req.body); 
    
    // Check if houseName is provided
    if (!houseName) {
        return res.status(400).json({ error: 'House name is required' });
    }

    try {
        const booking = await prisma.bookingrq.create({
            data: {
                firstname: firstName,
                lastname: lastName,
                checkin: new Date(checkInDate),
                checkout: new Date(checkOutDate),
                phonenumber_int: parseInt(phoneNumber),
                amount: parseInt(amount),
                houseName,  // Use the houseName from the request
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
app.post('/mvcapp/userbooking/pioneer', async (req, res) => {
    // Include houseName in the destructuring
    const { firstName, lastName, checkInDate, checkOutDate, phoneNumber, amount, receiptImages, houseName } = req.body;
    console.log('Incoming data:', req.body); 
    
    // Check if houseName is provided
    if (!houseName) {
        return res.status(400).json({ error: 'House name is required' });
    }

    try {
        const booking = await prisma.bookingrq.create({
            data: {
                firstname: firstName,
                lastname: lastName,
                checkin: new Date(checkInDate),
                checkout: new Date(checkOutDate),
                phonenumber_int: parseInt(phoneNumber),
                amount: parseInt(amount),
                houseName,  // Use the houseName from the request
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

app.post('/mvcapp/AdminBooking', async (req, res) => {
    const { firstName, lastName, checkInDate, checkOutDate, phoneNumber, amount, receiptImages, houseName, roomType } = req.body;
    console.log('Incoming data for admin booking:', req.body);

    if (!houseName) {
        return res.status(400).json({ error: 'House name is required' });
    }

    try {
        const adminBooking = await prisma.adminBooking.create({
            data: {
                firstname: firstName,
                lastname: lastName,
                checkin: new Date(checkInDate),
                checkout: new Date(checkOutDate),
                phonenumber: phoneNumber,
                amount: parseInt(amount),
                houseName,
                roomType,
                receipts: {
                    create: receiptImages.map((uri) => ({ fileUrl: uri })),
                },
            },
        });
        res.status(201).json(adminBooking);
    } catch (error) {
        console.error('Error creating admin booking:', error);
        res.status(500).json({ error: 'Error creating admin booking' });
    }
});



// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
