import express from 'express';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import cors from 'cors';  
import bcryptjs from 'bcryptjs';


dotenv.config();
const app = express();
const prisma = new PrismaClient();


app.use((req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });  

// Enable CORS for all origins (this is the simplest option)
app.use(cors());

// Middleware to parse JSON requests
app.use(express.json());

// Basic route to confirm the server is running
app.get('/', (req, res) => res.send('Express server is running!'));

// GET route to fetch all user bookings, with receipts
app.get('/mvcapp/userbooking', async (req, res) => {
    try {
        // Fetch bookings, but remove the 'receipts' relation since it's not in the schema anymore
        const bookings = await prisma.bookingrq.findMany({
            include: {
                // If you still want to include the Requestresponse, you can do it like this:
                requestResponse: true,
                user: true,  // If you want user data along with the booking
            },
        });

        res.status(200).json(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ error: 'Error fetching bookings' });
    }
});


// GET route to fetch all request responses (for admin view)
app.get('/mvcapp/requestresponse', async (req, res) => {
    try {
        const responses = await prisma.requestresponse.findMany({
            include: { user: true }, // Including user details if needed
        });
        res.status(200).json(responses);
    } catch (error) {
        console.error('Error fetching request responses:', error);
        res.status(500).json({ error: 'Failed to fetch request responses' });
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

app.post('/mvcapp/createacc', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }

    try {
        const existingUser = await prisma.login.findUnique({ where: { username } });
        if (existingUser) {
            return res.status(409).json({ message: 'Username already exists' });
        }

        // Hash the password before saving it
        const hashedPassword = await bcryptjs.hash(password, 10); // 10 is the salt rounds

        const newUser = await prisma.login.create({
            data: { username, password: hashedPassword },
        });

        res.status(201).json({ message: 'Account created successfully', user: newUser });
    } catch (error) {
        console.error('Error creating account:', error);
        res.status(500).json({ error: 'Failed to create account' });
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
    const { firstname, lastname, checkin, checkout, phonenumber, amount, houseName, userId } = req.body;

    // Log request body
    console.log('Received request body:', req.body);

    // Validate required fields
    if (!firstname || !lastname || !checkin || !checkout || !phonenumber || !amount || !houseName || !userId) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    // Validate dates
    const parsedCheckin = new Date(checkin);
    const parsedCheckout = new Date(checkout);

    if (isNaN(parsedCheckin) || isNaN(parsedCheckout)) {
        return res.status(400).json({ error: 'Invalid check-in or check-out date' });
    }

    // Validate amount
    const parsedAmount = parseInt(amount, 10);
    if (isNaN(parsedAmount)) {
        return res.status(400).json({ error: 'Amount must be a valid number' });
    }

    // Validate phone number length
    const phoneNumberTrimmed = phonenumber.trim();  // Use 'phonenumber' instead of 'phoneNumber'
    if (phoneNumberTrimmed.length !== 11) {
        return res.status(400).json({ error: 'Phone number must be exactly 11 characters' });
    }

    // Log parsed data
    console.log('Parsed data:', { firstname, lastname, parsedCheckin, parsedCheckout, phoneNumberTrimmed, parsedAmount, houseName, userId });

    try {
        // Create the booking and associate it with the user
        const booking = await prisma.bookingrq.create({
            data: {
                firstname: firstname,  // 'firstname' instead of 'firstName'
                lastname: lastname,    // 'lastname' instead of 'lastName'
                checkin: parsedCheckin,
                checkout: parsedCheckout,
                phonenumber: phoneNumberTrimmed,  // Correct field name
                amount: parsedAmount,
                houseName,
                user: { connect: { id: userId } },
                // We removed the receipts handling
            },
        });

        // Optionally, create a corresponding Requestresponse if you want to directly link it
        const requestResponse = await prisma.requestresponse.create({
            data: {
                firstname: firstname,
                lastname: lastname,
                checkin: parsedCheckin,
                checkout: parsedCheckout,
                phonenumber: phoneNumberTrimmed,
                amount: parsedAmount,
                houseName,
                userId: userId,  // Connect the user to the request response
                bookingId: booking.id, // Link to the booking
                status: 'Pending',  // Default status (adjust as needed)
            },
        });

        // Optionally, you can now return both booking and request response data
        res.status(201).json({
            booking,
            requestResponse
        });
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
        const existingResponse = await prisma.requestresponse.findUnique({
            where: {
                bookingId: parsedBookingId
            }
        });

        if (existingResponse) {
            return res.status(400).json({ error: 'A response already exists for this booking' });
        }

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

        const userId = booking.userId;

        const response = await prisma.requestresponse.create({
            data: {
                bookingId: parsedBookingId,
                firstname,
                lastname,
                checkin: new Date(checkin),
                checkout: new Date(checkout),
                amount: parseFloat(amount),
                houseName,
                phonenumber,
                roomType,
                roomNumber,
                status,
                userId,
            },
        });

        res.status(201).json(response);
    } catch (error) {
        console.error('Error creating Requestresponse entry:', error);
        res.status(500).json({ error: 'Error creating Requestresponse entry' });
    }
});
//marked
// POST route for creating a booking in the AdminBooking table
app.post('/mvcapp/adminbooking/create', async (req, res) => {
    console.log('Booking request received:', req.body);
    const {
      firstname,
      lastname,
      checkInDate,
      checkOutDate,
      phonenumber,
      amount,
      houseName,
      roomType,
      roomNumber,
      receiptImages, // Array of receipt data or IDs
      adminId,
    } = req.body;
  
    try {
      // Validate dates
      const checkinDate = new Date(checkInDate);
      const checkoutDate = new Date(checkOutDate);
      if (isNaN(checkinDate.getTime()) || isNaN(checkoutDate.getTime())) {
        return res.status(400).json({ error: 'Invalid check-in or check-out date' });
      }
  
      // Validate amount and adminId
      if (isNaN(parseFloat(amount)) || isNaN(parseInt(adminId))) {
        return res.status(400).json({ error: 'Invalid amount or adminId' });
      }
  
      // Create booking
      const newBooking = await prisma.adminBooking.create({
        data: {
          firstname,
          lastname,
          checkin: checkinDate,
          checkout: checkoutDate,
          phonenumber,
          amount: parseFloat(amount),
          houseName,
          roomType,
          roomNumber,
          receipts: receiptImages
            ? {
                // Assuming receiptImages contains an array of IDs
                connect: receiptImages.map(id => ({ id })),
              }
            : undefined,
          adminId: parseInt(adminId),
        },
      });
  
      res.status(201).json({ message: 'Booking created successfully!', booking: newBooking });
    } catch (error) {
      console.error('Prisma Error:', error);
      if (error.code === 'P2003') {
        return res.status(400).json({ error: 'Invalid adminId or related data' });
      }
      res.status(500).json({ error: 'Failed to create booking' });
    }
  });
  



// GET route for fetching all admin bookings
app.get('/mvcapp/adminbooking', async (req, res) => {
    try {
        const adminBookings = await prisma.adminBooking.findMany();
        res.status(200).json(adminBookings);
    } catch (error) {
        console.error('Error fetching admin bookings:', error);
        res.status(500).json({ error: 'Failed to fetch admin bookings' });
    }
});

app.get('/user/:id', async (req, res) => {
    const { id } = req.params;
  
    try {
      const user = await prisma.login.findUnique({
        where: { id: parseInt(id) },
        select: { firstname: true, lastname: true },
      });
  
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
  
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: 'An error occurred while fetching user data' });
    }
  });
  

// POST route for admin login
app.post('/adminlogin', async (req, res) => {
    const { username, password } = req.body;

    try {
        const admin = await prisma.adminLogin.findUnique({
            where: { username: username },
        });

        if (!admin || admin.password !== password) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        res.status(200).json({ adminId: admin.id });
    } catch (error) {
        console.error('Error during admin login:', error);
        res.status(500).json({ error: 'Admin login failed' });
    }
});

//sample


app.get('/mvcapp/userbooking/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const booking = await prisma.bookingrq.findUnique({
            where: { id: parseInt(id) },
        });
        if (!booking) {
            return res.status(404).json({ message: "Booking not found." });
        }
        res.json(booking);
    } catch (error) {
        console.error('Error fetching booking request:', error);
        res.status(500).json({ error: 'Failed to fetch booking request' });
    }
});

// Update the status of a request in Requestresponse table
app.put('/mvcapp/requestresponse/:id', async (req, res) => {
    const bookingId = parseInt(req.params.id, 10); // Use bookingId from the URL.
  
    try {
      const updatedRecord = await prisma.requestresponse.update({
        where: { bookingId }, // Match by bookingId instead of id.
        data: {
          status: req.body.status,
          roomType: req.body.roomType,
          roomNumber: req.body.roomNumber,
        },
      });
  
      res.json(updatedRecord);
    } catch (error) {
      console.error('Error updating Requestresponse:', error);
      res.status(500).json({ error: 'Failed to update Requestresponse' });
    }
  });
  
  




// Delete a booking request by ID
app.delete('/mvcapp/delete-booking/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const deletedBooking = await prisma.bookingrq.delete({
            where: { id: parseInt(id) },
        });

        res.json({ message: 'Booking request deleted successfully.', deletedBooking });
    } catch (error) {
        console.error('Error deleting booking request:', error);
        res.status(500).json({ error: 'Failed to delete booking request' });
    }
});
// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
