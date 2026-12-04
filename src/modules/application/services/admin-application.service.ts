import { Types } from "mongoose";
import mongoose from "mongoose";
import { applicationRepository } from "../application.repository.js";
import { APPLICATION_STATUS } from "../application.Constants.js";
import { ApiError } from "../../../utils/apiError.js";
import { RestaurantApplication } from "../application.model.js";
import type { ApplicationStatus } from "../application.types.js";

export class AdminApplicationService {
  // Get all applications
  async getAllApplications(filters: {
    status?: ApplicationStatus;
    page?: number;
    limit?: number;
  }) {
    return await applicationRepository.findAll(filters);
  }

  // Request additional information
  async requestApplicationInfo(
    applicationId: string,
    adminId: string,
    reason: string,
  ) {
    const application = await applicationRepository.findById(applicationId);

    if (!application) {
      throw new Error("Application not found");
    }

    const allowedStatuses = [
      APPLICATION_STATUS.SUBMITTED,
      APPLICATION_STATUS.UNDER_REVIEW,
      APPLICATION_STATUS.RESUBMITTED,
    ];

    if (!allowedStatuses.includes(application.status as never)) {
      throw new Error("Cannot request information at this stage");
    }

    return await applicationRepository.updateById(applicationId, {
      $set: {
        status: APPLICATION_STATUS.INFO_REQUESTED,
        "review.reviewedBy": new Types.ObjectId(adminId),
        "review.reviewedAt": new Date(),
        "review.infoRequested": reason,
      },
      $push: {
        statusHistory: {
          status: APPLICATION_STATUS.INFO_REQUESTED,
          changedBy: new Types.ObjectId(adminId),
          note: reason,
          changedAt: new Date(),
        },
      },
    });
  }

  // Reject application
  async rejectApplication(
    applicationId: string,
    adminId: string,
    reason: string,
  ) {
    const application = await applicationRepository.findById(applicationId);

    if (!application) {
      throw new Error("Application not found");
    }

    if (
      [APPLICATION_STATUS.APPROVED, APPLICATION_STATUS.REJECTED].includes(
        application.status as never,
      )
    ) {
      throw new Error("Application has already been finalized");
    }

    return await applicationRepository.updateById(applicationId, {
      $set: {
        status: APPLICATION_STATUS.REJECTED,
        "review.reviewedBy": new Types.ObjectId(adminId),
        "review.reviewedAt": new Date(),
        "review.rejectionReason": reason,
      },
      $push: {
        statusHistory: {
          status: APPLICATION_STATUS.REJECTED,
          changedBy: new Types.ObjectId(adminId),
          note: reason,
          changedAt: new Date(),
        },
      },
    });
  }
}

export const adminApplicationService = new AdminApplicationService();
