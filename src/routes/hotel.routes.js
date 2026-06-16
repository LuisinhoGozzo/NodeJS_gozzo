import express from "express";

import {
  createGuestController,
  getGuestController,
  updateGuestController,
  deleteGuestController,
} from "../controllers/guest.controller.js";

import {
  createRoomController,
  getRoomController,
  updateRoomController,
  deleteRoomController,
} from "../controllers/room.controller.js";

import {
  createReservationController,
  getReservationController,
  updateReservationController,
  deleteReservationController,
  checkAvailabilityController,
  getReservationByGuestController,
} from "../controllers/reserv.controller.js";

const router = express.Router();

router.post("/guest", createGuestController);
router.get("/guest", getGuestController);
router.patch("/guest/:id", updateGuestController);
router.delete("/guest/:id", deleteGuestController);

router.post("/room", createRoomController);
router.get("/room", getRoomController);
router.patch("/room/:id", updateRoomController);
router.delete("/room/:id", deleteRoomController);

router.post("/reservation", createReservationController);
router.get("/reservation", getReservationController);
router.get("/availability", checkAvailabilityController);
router.get("/reservation/guest/:guestId",getReservationByGuestController);
router.patch("/reservation/:id", updateReservationController);
router.delete("/reservation/:id", deleteReservationController);

export default router;