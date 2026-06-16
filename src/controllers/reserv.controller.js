import Reservation from "../models/reserv.model.js";
import Room from "../models/room.model.js";

export const createReservationController = async (req, res) => {
  try {
    const { checkInDate, checkOutDate, room, guest } = req.body;
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    if (checkOut <= checkIn) {
      return res
        .status(400)
        .json({ message: "Check-out date must be after check-in date." });
    }

    // Validación: Evitar solapamientos para la misma habitación
    const conflict = await Reservation.findOne({
      room,
      $or: [{ checkInDate: { $lt: checkOut }, checkOutDate: { $gt: checkIn } }],
    });

    if (conflict) {
      const roomData = await Room.findById(room);
      const number = roomData ? roomData.roomNumber : "requested";
      return res.status(400).json({
        message: `The room ${number} is already reserved for those dates.`,
      });
    }

    const newReservation = new Reservation({
      checkInDate: checkIn,
      checkOutDate: checkOut,
      room,
      guest,
    });
    await newReservation.save();
    res.status(201).json(newReservation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getReservationController = async (req, res) => {
  try {
    const reservation = await Reservation.find()
      .populate("guest")
      .populate("room");
    res.status(200).json(reservation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateReservationController = async (req, res) => {
  try {
    const { checkInDate, checkOutDate, room } = req.body;
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    if (checkOut <= checkIn) {
      return res
        .status(400)
        .json({ message: "Check-out date must be after check-in date." });
    }

    const conflict = await Reservation.findOne({
      _id: { $ne: req.params.id },
      room,
      $or: [{ checkInDate: { $lt: checkOut }, checkOutDate: { $gt: checkIn } }],
    });

    if (conflict) {
      const roomData = await Room.findById(room);
      const number = roomData ? roomData.roomNumber : "requested";
      return res
        .status(400)
        .json({
          message: `The room ${number} is already reserved for those dates.`,
        });
    }

    const updatedReservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    if (!updatedReservation)
      return res.status(404).json({ message: "Reservation not found" });
    res.status(200).json(updatedReservation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteReservationController = async (req, res) => {
  try {
    const deletedReservation = await Reservation.findByIdAndDelete(
      req.params.id,
    );
    if (!deletedReservation)
      return res.status(404).json({ message: "Reservation not found" });
    res.status(200).json({ message: "This Reservation has been deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const checkAvailabilityController = async (req, res) => {
  try {
    const { start, end } = req.query;
    const startDate = new Date(start);
    const endDate = new Date(end);

    if (!start || !end || endDate <= startDate) {
      return res.status(400).json({ message: "Invalid dates." });
    }

    const reservedRoomIds = await Reservation.find({
      $or: [
        { checkInDate: { $lt: endDate }, checkOutDate: { $gt: startDate } },
      ],
    }).distinct("room");

    const availableRoom = await Room.find({ _id: { $nin: reservedRoomIds } });
    res.status(200).json(availableRoom);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getReservationByGuestController = async (req, res) => {
  try {
    const reservation = await Reservation.find({ guest: req.params.guestId })
      .populate("guest") /*this shows the guest's name*/
      .populate("room"); /*plus the room that was reserved*/

    if (reservation.lenght === 0) {
      return res.status(404).json({ message: "Reservations not found" });
    }

    res.status(200).json(reservation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
