import { Router } from "express";

import { applicationController } from "../controllers/application.controller.js";
import { verifyJWT } from "../../../middleware/verifyJWT.middleware.js";
import { authorizeRole } from "../../../middlewares/role.middleware.js";

const router: Router = Router();

// Authentication and role authorization
router.use(verifyJWT, authorizeRole("RESTAURANT_OWNER"));

// Submit restaurant application
router.post("/", applicationController.submitApplication);

// Get logged-in user's applications
router.get("/me", applicationController.getMyApplications);

// Update application when additional information is requested
router.put("/:id", applicationController.updateApplication);

export default router;
