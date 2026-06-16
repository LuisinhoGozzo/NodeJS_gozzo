import mongoose from "mongoose";

const guestSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
});

const Guest = mongoose.model("Guest", guestSchema);
export default Guest;

/**
 * Expected JSON structure for creating/updating a guest:
 * {
 *  "firstName": "Arnold",
 *	"lastName": "Schwarzenegger",
 *  "email": "terminator@gmail.com",
 *  "phone": "04125551234",
 * }
 */
