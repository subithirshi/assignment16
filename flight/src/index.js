// eslint-disable-next-line no-undef
const mongoose = require('mongoose');

// 1. Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/flightBookingDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// 2. Define Booking Schema
const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  from: { type: String, required: true },
  destination: { type: String, required: true },
  bookedDate: { type: Date, required: true },
  bookingStatus: {
    type: String,
    enum: ['Confirmed', 'Not confirmed', 'Completed'],
    required: true
  }
});

// 3. Create Booking Model
const Booking = mongoose.model('Booking', bookingSchema);

// 4. CREATE: Insert Multiple Bookings
async function createBookings() {
  const bookings = [
    {
      name: "Alice Johnson",
      from: "New York",
      destination: "London",
      bookedDate: new Date("2025-10-01"),
      bookingStatus: "Confirmed"
    },
    {
      name: "Bob Smith",
      from: "Los Angeles",
      destination: "Tokyo",
      bookedDate: new Date("2025-10-02"),
      bookingStatus: "Not confirmed"
    },
    {
      name: "Charlie Brown",
      from: "Paris",
      destination: "Rome",
      bookedDate: new Date("2025-10-03"),
      bookingStatus: "Completed"
    },
    {
      name: "Diana Prince",
      from: "Berlin",
      destination: "Dubai",
      bookedDate: new Date("2025-10-04"),
      bookingStatus: "Not confirmed"
    }
  ];

  await Booking.insertMany(bookings);
  console.log("📥 Bookings inserted successfully.");
}

// 5. READ: Get All 'Not confirmed' Bookings
async function readPendingBookings() {
  const pending = await Booking.find({ bookingStatus: "Not confirmed" });
  console.log("📋 Pending Bookings:");
  console.log(pending);
}

// 6. UPDATE: Change booking status by name
async function updateBookingStatusByName(name, newStatus) {
  const result = await Booking.updateMany(
    { name: name },
    { $set: { bookingStatus: newStatus } }
  );
  console.log(`🔄 Booking status updated for ${name}:`, result);
}

// 7. DELETE: Remove all 'Completed' bookings
async function deleteCompletedBookings() {
  const result = await Booking.deleteMany({ bookingStatus: "Completed" });
  console.log("🗑️ Deleted 'Completed' bookings:", result);
}

// 8. Run All CRUD Operations in Order
async function run() {
  try {
    await createBookings();                 // Create
    await readPendingBookings();           // Read
    await updateBookingStatusByName("Bob Smith", "Confirmed");  // Update
    await deleteCompletedBookings();       // Delete
  } catch (err) {
    console.error("❌ Error during CRUD operations:", err);
  } finally {
    mongoose.connection.close();           // Always close connection
  }
}

run();
