import type { RequestHandler } from "express";

import { adminApplicationService } from "../services/admin-application.service.js";
import { ApiResponse } from "../../../utils/apiResponse.js";
import { AsyncHandler } from "../../../utils/ayncHandler.js";
import type { ApplicationStatus } from "../application.types.js";

export class AdminApplicationController {
  getAllApplications: RequestHandler = AsyncHandler(async (req, res) => {
    const { status, page = "1", limit = "10" } = req.query;

    const applications = await adminApplicationService.getAllApplications({
      ...(typeof status === "string"
        ? { status: status as ApplicationStatus }
        : {}),
      page: Number(page),
      limit: Number(limit),
    });

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          applications,
          "Restaurant applications fetched successfully",
        ),
      );
  });

  requestApplicationInfo: RequestHandler = AsyncHandler(async (req, res) => {
    const adminId = req.user.id;
    const applicationId = req.params.id;

    if (!applicationId || Array.isArray(applicationId)) {
      throw new Error("Invalid application ID");
    }

    const { reason } = req.body;

    const application = await adminApplicationService.requestApplicationInfo(
      applicationId,
      adminId,
      reason,
    );

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          application,
          "Additional information requested successfully",
        ),
      );
  });

  rejectApplication: RequestHandler = AsyncHandler(async (req, res) => {
    const adminId = req.user.id;
    const applicationId = req.params.id;

    if (!applicationId || Array.isArray(applicationId)) {
      throw new Error("Invalid application ID");
    }

    const { reason } = req.body;

    const application = await adminApplicationService.rejectApplication(
      applicationId,
      adminId,
      reason,
    );

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          application,
          "Restaurant application rejected successfully",
        ),
      );
  });
}

export const adminApplicationController = new AdminApplicationController();
