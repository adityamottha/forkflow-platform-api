import { Router } from "express";

import { adminApplicationController } from "../controllers/admin-application.controller.js";
import { verifyJWT } from "../../../middleware/verifyJWT.middleware.js";
import { authorizeRole } from "../../../middlewares/role.middleware.js";

const router: Router = Router();

// Authentication and admin authorization
router.use(verifyJWT, authorizeRole("ADMIN"));

// Get all restaurant applications
router.get("/", adminApplicationController.getAllApplications);

// Request additional application information
router.patch(
  "/:id/request-info",
  adminApplicationController.requestApplicationInfo,
);

// Reject restaurant application
router.patch("/:id/reject", adminApplicationController.rejectApplication);

export default router;
