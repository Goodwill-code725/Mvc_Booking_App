import express from 'express';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const prisma = new PrismaClient();

// Middleware to parse JSON requests
app.use(express.json());

// Basic route to confirm the server is running
app.get('/', (req, res) => res.send('Express server is running!'));

// GET route to fetch all user bookings, with receipts
app.get('/mvcapp/userbooking', async (req, res) => {
    try {
        const bookings = await prisma.bookingrq.findMany({ include: { receipts: true } });
        res.status(200).json(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ error: 'Error fetching bookings' });
    }
});

// GET route to fetch all admin bookings
app.get('/mvcapp/AdminBooking', async (req, res) => {
    try {
        // Adjust the query as needed for admin-specific bookings
        const adminBookings = await prisma.requestresponse.findMany({
            include: { user: true }, // Assuming you want to include user details
        });
        res.status(200).json(adminBookings);
    } catch (error) {
        console.error('Error fetching admin bookings:', error);
        res.status(500).json({ error: 'Error fetching admin bookings' });
    }
});


// Single route for fetching specific booking by ID
app.get('/mvcapp/Bookingrq/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const booking = await prisma.bookingrq.findUnique({ where: { id: parseInt(id) } });
        if (!booking) return res.status(404).json({ error: 'Booking not found' });
        res.json(booking);
    } catch (error) {
        console.error('Error fetching booking data:', error);
        res.status(500).json({ error: 'Failed to fetch booking data' });
    }
});

// Route to handle booking request responses
app.get('/mvcapp/requestresponse', async (req, res) => {
    try {
        const responses = await prisma.requestresponse.findMany();
        res.status(200).json(responses);
    } catch (error) {
        console.error('Error fetching request responses:', error);
        res.status(500).json({ error: 'Failed to fetch request responses' });
    }
});

// Fetch requests based on userId
app.get('/mvcapp/Requestsresponse/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
      const requests = await prisma.requestresponse.findMany({
        where: { userId: parseInt(userId) },
        include: { booking: true },
      });
      if (requests.length === 0) {
        return res.status(404).json({ message: "No requests found for this user." });
      }
      res.json(requests);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch requests' });
    }
  });
  

// POST route for user login
app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await prisma.login.findUnique({
            where: { username: username },
        });

        if (!user || user.password !== password) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        res.status(200).json({ userId: user.id });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// POST route to create a user booking
app.post('/mvcapp/userbooking/:houseType', async (req, res) => {
    const { firstName, lastName, checkInDate, checkOutDate, phoneNumber, amount, receiptImages, houseName, userId } = req.body;
    const { houseType } = req.params;

    try {
        const booking = await prisma.bookingrq.create({
            data: {
                firstname: firstName,
                lastname: lastName,
                checkin: new Date(checkInDate),
                checkout: new Date(checkOutDate),
                phonenumber: phoneNumber,   
                amount: parseInt(amount),
                houseName,
                user: { connect: { id: parseInt(userId) } }, // Associate the userId with the booking
                receipts: { create: receiptImages ? receiptImages.map(uri => ({ fileUrl: uri })) : [] },
            },
        });
        res.status(201).json(booking);
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({ error: 'Error creating booking' });
    }
});

// POST route to handle booking request responses
app.post('/mvcapp/Requestresponse', async (req, res) => {
    const {
        bookingId,
        firstname,
        lastname,
        checkin,
        checkout,
        amount,
        houseName,
        phonenumber,
        roomType,
        roomNumber,
        status
    } = req.body;

    const parsedBookingId = parseInt(bookingId);

    if (isNaN(parsedBookingId)) {
        return res.status(400).json({ error: 'Invalid bookingId' });
    }

    try {
        // Check if a response already exists for this booking
        const existingResponse = await prisma.requestresponse.findUnique({
            where: {
                bookingId: parsedBookingId
            }
        });

        if (existingResponse) {
            return res.status(400).json({ error: 'A response already exists for this booking' });
        }

        // Get the userId from the associated Bookingrq
        const booking = await prisma.bookingrq.findUnique({
            where: {
                id: parsedBookingId
            },
            select: {
                userId: true
            }
        });

        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        const userId = booking.userId;  // The userId associated with this booking

        // Create the new Requestresponse entry with the userId
        const response = await prisma.requestresponse.create({
            data: {
                bookingId: parsedBookingId,
                firstname,
                lastname,
                checkin: new Date(checkin),
                checkout: new Date(checkout),
                amount: parseFloat(amount),  // Ensure that amount is a number
                houseName,
                phonenumber,
                roomType,
                roomNumber,
                status,
                userId, // Link to the user from the booking
            },
        });

        res.status(201).json(response);
    } catch (error) {
        console.error('Error creating Requestresponse entry:', error);
        res.status(500).json({ error: 'Error creating Requestresponse entry' });
    }
});

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));