import express from "express";
import { body } from "express-validator";
import TaskController from "../controllers/task.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

// All task routes require authentication
router.use(authMiddleware);

const taskValidation = [
  body("title")
    .optional()
    .isLength({ min: 1, max: 255 })
    .withMessage("Title must be between 1 and 255 characters"),
  body("priority")
    .optional()
    .isIn(["Low", "Medium", "High", "Critical"])
    .withMessage("Invalid priority"),
  body("status")
    .optional()
    .isIn(["Pending", "In Progress", "Completed", "On Hold"])
    .withMessage("Invalid status"),
  body("due_date").optional().isISO8601().withMessage("Invalid date format"),
  body("category_id")
    .optional()
    .isInt()
    .withMessage("Category ID must be an integer"),
];

const createTaskValidation = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: 1, max: 255 }),
  ...taskValidation,
];

router.post("/", createTaskValidation, TaskController.createTask);
router.get("/", TaskController.getTasks);
router.get("/:id", TaskController.getTaskById);
router.put("/:id", taskValidation, TaskController.updateTask);
router.delete("/:id", TaskController.deleteTask);

export default router;
