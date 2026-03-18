const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const roleMiddleware = require("../middleware/roleMiddleware");
const authorizationMiddleware = require("../middleware/authorizationMiddleware");

router.post(
  "/create",
  authorizationMiddleware,
  roleMiddleware(["admin"]),
  userController.create
);

router.get(
  "/getAllUsers",
  authorizationMiddleware,
  roleMiddleware(["admin"]),
  userController.getAllUsers
);

router.get(
  "/getUserById/:id",
  authorizationMiddleware,
  roleMiddleware(["admin"]),
  userController.getUserById
);

router.delete(
  "/delete/:id",
  authorizationMiddleware,
  roleMiddleware(["admin"]),
  userController.delete
);

router.put(
  "/update/:id",
  authorizationMiddleware,
  roleMiddleware(["admin"]),
  userController.update
);

module.exports = router;