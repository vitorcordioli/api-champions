import { Router } from "express";
import * as playerController from "../controllers/players-controller";
import * as clubsController from "../controllers/clubs-controller";

const router = Router();

//players
router.get('/players', playerController.getPlayer);
router.get('/players/:id', playerController.getPlayerById);
router.post('/players', playerController.postPlayer);
router.delete('/players/:id', playerController.deletePlayer);
router.patch('/players/:id', playerController.patchPlayer);

//clubs
router.get('/clubs', clubsController.getClubs);

export default router;