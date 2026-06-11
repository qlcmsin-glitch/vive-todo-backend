import { Router } from "express";
import Todo from "../models/Todo.js";

const router = Router();

const handle = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (error) {
    const status =
      error.name === "CastError" || error.name === "ValidationError" ? 400 : 500;
    res.status(status).json({ message: error.message });
  }
};

router.get(
  "/",
  handle(async (req, res) => {
    const filter = req.query.dateKey ? { dateKey: req.query.dateKey } : {};
    res.json(await Todo.find(filter).sort({ createdAt: 1 }));
  })
);

router.get(
  "/:id",
  handle(async (req, res) => {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "할일을 찾을 수 없습니다." });
    res.json(todo);
  })
);

router.post(
  "/",
  handle(async (req, res) => {
    const todo = await Todo.create(req.body);
    res.status(201).json(todo);
  })
);

router.put(
  "/:id",
  handle(async (req, res) => {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!todo) return res.status(404).json({ message: "할일을 찾을 수 없습니다." });
    res.json(todo);
  })
);

router.delete(
  "/:id",
  handle(async (req, res) => {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ message: "할일을 찾을 수 없습니다." });
    res.json(todo);
  })
);

export default router;
