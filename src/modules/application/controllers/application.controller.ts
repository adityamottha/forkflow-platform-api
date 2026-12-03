import type { RequestHandler } from "express";

import { applicationService } from "../services/application.service.js";
import { ApiResponse } from "../../../utils/apiResponse.js";
import { AsyncHandler } from "../../../utils/ayncHandler.js";

export class ApplicationController {
  submitApplication: RequestHandler = AsyncHandler(async (req, res) => {
    const userId = req.user.id;

    const application = await applicationService.submitApplication(
      userId,
      req.body,
    );

    return res
      .status(201)
      .json(
        new ApiResponse(
          201,
          application,
          "Restaurant application submitted successfully",
        ),
      );
  });

  getMyApplications: RequestHandler = AsyncHandler(async (req, res) => {
    const userId = req.user.id;

    const applications = await applicationService.getMyApplications(userId);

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

  updateApplication: RequestHandler = AsyncHandler(async (req, res) => {
    const userId = req.user.id;
    const applicationId = req.params.id;

    if (!applicationId || Array.isArray(applicationId)) {
      throw new Error("Invalid application ID");
    }

    const application = await applicationService.updateApplication(
      applicationId,
      userId,
      req.body,
    );

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          application,
          "Restaurant application updated successfully",
        ),
      );
  });
}

export const applicationController = new ApplicationController();
