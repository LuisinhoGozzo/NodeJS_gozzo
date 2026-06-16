import Room from '../models/room.model.js';

export const createRoomController = async (req, res) => {
    try {
        const room = new Room(req.body);
        await room.save();
        res.status(201).json(room);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getRoomController = async (req, res) => {
    try {
        const room = await Room.find();
        res.status(200).json(room);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateRoomController = async (req, res) => {
    try {
        const updatedRoom = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedRoom)
            return res.status(404).json({ message: 'Room not found' });
        res.status(200).json(updatedRoom);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteRoomController = async (req, res) => {
    try {
        const deletedRoom = await Room.findByIdAndDelete(req.params.id);
        if (!deletedRoom)
            return res.status(404).json({ message: 'Room not found' });
        res.status(200).json({ message: 'This Room has been deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};