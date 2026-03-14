import TaskModel from "../models/task.model.js";
import { validationResult } from "express-validator";

const TaskController = {
  async createTask(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const task = await TaskModel.create(req.body, req.user.userId);
      res.status(201).json(task);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getTasks(req, res) {
    try {
      const tasks = await TaskModel.findAll(req.query, req.user.userId);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getTaskById(req, res) {
    try {
      const task = await TaskModel.findById(req.params.id, req.user.userId);
      if (!task) return res.status(404).json({ error: "Task not found" });
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async updateTask(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const task = await TaskModel.update(
        req.params.id,
        req.body,
        req.user.userId,
      );
      if (!task) return res.status(404).json({ error: "Task not found" });
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async deleteTask(req, res) {
    try {
      const result = await TaskModel.delete(req.params.id, req.user.userId);
      if (!result) return res.status(404).json({ error: "Task not found" });
      res.json({ message: "Task deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
};

export default TaskController;
