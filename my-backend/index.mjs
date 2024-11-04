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

app.get('/Bookingrq', async (req, res) => {
    try {
      const bookings = await prisma.bookingrq.findMany();
      
      // Map over the bookings to convert BigInt fields to strings
      const sanitizedBookings = bookings.map(booking => ({
        ...booking,
        phonenumber: booking.phonenumber ? booking.phonenumber.toString() : null,
      }));
  
      res.json(sanitizedBookings);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      res.status(500).json({ error: 'Error fetching bookings' });
    }
  });
  
app.get('/mvcapp/Bookingrq/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const booking = await prisma.bookingrq.findUnique({
            where: { id: parseInt(id) },
        });

        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        res.json(booking);
    } catch (error) {
        console.error('Error fetching booking data:', error);
        res.status(500).json({ error: 'Failed to fetch booking data' });
    }
});

app.get('/mvcapp/Bookingrq/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const booking = await prisma.bookingrq.findUnique({
            where: { id: parseInt(id) },
        });

        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        res.json(booking);
    } catch (error) {
        console.error('Error fetching booking data:', error);
        res.status(500).json({ error: 'Failed to fetch booking data' });
    }
});

// Requestresponse table /admintabs/history
app.get('/mvcapp/requestresponse', async (req, res) => {
    try {
        const responses = await prisma.requestresponse.findMany();
        res.status(200).json(responses);
    } catch (error) {
        console.error('Error fetching request responses:', error);
        res.status(500).json({ error: 'Failed to fetch request responses' });
    }
});

//viewhistoryinputs
app.get('/mvcapp/Requestresponse', async (req, res) => {
    try {
        // Fetch the latest request based on creation date or some other criteria
        const latestRequest = await prisma.requestresponse.findFirst({
            orderBy: {
                createdAt: 'desc', // Assumes 'createdAt' is a timestamp field
            },
            include: {
                receipts: true, // Include receipts if needed
            },
        });

        if (!latestRequest) {
            return res.status(404).json({ error: 'No request found' });
        }

        res.status(200).json(latestRequest);
    } catch (error) {
        console.error('Error fetching request data:', error);
        res.status(500).json({ error: 'Failed to fetch request data' });
    }
});

// GET route for users to fetch their request responses /uievents/rqresponse
app.get('/mvcapp/requestresponse', async (req, res) => {
    try {
        const userId = req.user.id; 
        const responses = await prisma.requestresponse.findMany({
            where: {
                userId: userId, // Filter by user ID
            },
        });
        res.status(200).json(responses);
    } catch (error) {
        console.error('Error fetching user request responses:', error);
        res.status(500).json({ error: 'Failed to fetch user request responses' });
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
                phonenumber: phoneNumber,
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
                phonenumber: phoneNumber,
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
                phonenumber: phoneNumber,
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

app.post('/login', async (req, res) => {
    const { username, password } = req.body; // Assuming you're using 'username' and 'password'

    // Validate input
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    try {
        // Find the user by username
        const user = await prisma.login.findUnique({
            where: { username: username }, // Adjust according to your database schema
        });

        // Check if user exists and if password matches
        if (!user || user.password !== password) {
            return res.status(401).json({ error: 'Invalid username or password' }); // 401 Unauthorized
        }

        // Optionally, you can implement token generation for session management here
        // For example, using JWT:
        // const token = jwt.sign({ userId: user.id }, 'your-secret-key', { expiresIn: '1h' });

        res.status(200).json({ message: 'Login successful', user }); // Or return the token
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/mvcapp/Requestresponse', async (req, res) => {
    console.log('Request body:', req.body);
    
    const { bookingId, roomType, roomNumber, status, firstname, lastname, checkin, checkout, amount, houseName, phonenumber } = req.body;

    // Validate required fields
    if (!bookingId || !roomType || !roomNumber || !firstname || !lastname || !checkin || !checkout || !amount || !houseName || !phonenumber) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    
    try {
        // Check if the booking exists
        const existingBooking = await prisma.bookingrq.findUnique({
            where: { id: bookingId },
        });

        if (!existingBooking) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        // Create the accepted booking response
        const acceptedBooking = await prisma.requestresponse.create({
            data: {
                firstname,
                lastname,
                checkin,
                checkout,
                amount,
                houseName,
                phonenumber,
                roomType,
                roomNumber,
                status,
                bookingId,
            },
        });

        // Return the created booking response
        res.status(201).json({ message: 'Booking accepted successfully', acceptedBooking });
    } catch (error) {
        console.error('Error processing accepted booking:', error);
        res.status(500).json({ error: 'Failed to process booking' });
    }
});

//test space 
// Fetch requests based on userId
app.get('/Requestsresponse/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
      const requests = await prisma.requestresponse.findMany({
        where: {
          userId: parseInt(userId), // Ensure userId is an integer
        },
        include: {
          booking: true, // Include related Bookingrq data
        },
      });
      res.json(requests);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch requests' });
    }
  });
  

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
