import express from "express";
import { body } from "express-validator";
import { getSleepLogs, createSleepLog, deleteSleepLog } from "../controllers/sleepLogController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", getSleepLogs);

router.post(
  "/",
  [
    body("bedtime").notEmpty().withMessage("Bedtime is required"),
    body("wakeTime").notEmpty().withMessage("Wake time is required"),
    body("quality").isInt({ min: 1, max: 5 }).withMessage("Quality must be between 1 and 5"),
    body("duration").isFloat({ min: 0 }).withMessage("Duration must be positive"),
    body("date").notEmpty().withMessage("Date is required"),
  ],
  createSleepLog
);

router.delete("/:id", deleteSleepLog);

export default router;

