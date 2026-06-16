import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true,
  },
  roomType: {
    type: String,
    required: true,
    enum: ["single", "double", "suite"],
  },
});

const Room = mongoose.model("Room", roomSchema);
export default Room;

/**
 * Expected JSON structure for creating/updating a room:
 * {
 *  "roomNumber": "202",
 *  "roomType": "double"
 * }
 */
