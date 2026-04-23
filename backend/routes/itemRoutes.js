const express = require("express");
const router = express.Router();

const {
  createItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
  searchItems
} = require("../controllers/itemController");

const protect = require("../middleware/authMiddleware");

// Routes
router.post("/items", protect, createItem);
router.get("/items", getItems);
router.get("/items/search", searchItems);
router.get("/items/:id", getItemById);
router.put("/items/:id", protect, updateItem);
router.delete("/items/:id", protect, deleteItem);

module.exports = router;