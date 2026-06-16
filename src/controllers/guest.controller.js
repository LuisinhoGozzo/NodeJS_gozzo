import Guest from '../models/guest.model.js';

export const createGuestController = async (req, res) => {
    try {
        const guest = new Guest(req.body);
        await guest.save();
        res.status(201).json(guest);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getGuestController = async (req, res) => {
    try {
        const guest = await Guest.find();
        res.status(200).json(guest);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateGuestController = async (req, res) => {
    try {
        const updatedGuest = await Guest.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedGuest)
            return res.status(404).json({ message: 'Guest not found' });
        res.status(200).json(updatedGuest);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteGuestController = async (req, res) => {
    try {
        const deletedGuest = await Guest.findByIdAndDelete(req.params.id);
        if (!deletedGuest)
            return res.status(404).json({ message: 'Guest not found' });
        res.status(200).json({ message: 'This Guest has been deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};