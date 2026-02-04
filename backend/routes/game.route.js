import express from "express";
import { getNextQuestion } from "../api/game.api.js";
const router = express.Router();

router.post("/next-question", getNextQuestion);

export default router;