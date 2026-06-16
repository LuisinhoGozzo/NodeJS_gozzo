import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
  checkInDate: {
    type: Date,
    required: true
  },
  checkOutDate: {
    type: Date,
    required: true
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    required: true
  },
  guest: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Guest',
    required: true
  }
},
{ 
  timestamps: true
}
);

const Reservation = mongoose.model("Reservation", reservationSchema);
export default Reservation;

/**
 * Expected JSON structure for creating/updating a reservation:
 * {
 *  "checkInDate": "2026-06-13",
 *  "checkOutDate": "2026-06-15",
 *  "room": "6a1f014daa9fedffc21fd49c",
 *  "guest": "6a1efda5aa9fedffc21fd498"
 * }
 */