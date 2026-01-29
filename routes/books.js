import express from "express";
import { authMiddleware, adminOnly } from "../middleware/authMiddleware.js";
import { getAllBooks, getBookById, importBooksFromJSON } from "../controllers/bookController.js";
import { createBook, updateBook, deleteBook } from "../controllers/bookController.js";

const router = express.Router();

router.post("/", authMiddleware, adminOnly, createBook);
router.put("/:id", authMiddleware, adminOnly, updateBook);
router.delete("/:id", authMiddleware, adminOnly, deleteBook);

router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.post("/import", importBooksFromJSON);

export default router;