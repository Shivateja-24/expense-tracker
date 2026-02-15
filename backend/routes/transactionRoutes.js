const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  createTransaction,
  getTransactions,
  deleteTransaction,
} = require("../controllers/transactionController");

router.post("/", protect, createTransaction);
router.get("/", protect, getTransactions);
router.delete("/:id", protect, deleteTransaction);

module.exports = router;
//console.log("protect:", protect);
//console.log("createTransaction:", createTransaction);
//console.log("getTransactions:", getTransactions);
//console.log("deleteTransaction:", deleteTransaction);
