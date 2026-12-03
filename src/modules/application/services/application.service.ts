import { Types } from "mongoose";

import { applicationRepository } from "../application.repository.js";
import { APPLICATION_STATUS } from "../application.Constants.js";

import type { IRestaurantApplication } from "../application.types.js";

type CreateApplicationInput = Omit<
  IRestaurantApplication,
  | "user"
  | "status"
  | "isOpen"
  | "statusHistory"
  | "review"
  | "resubmissionCount"
  | "restaurant"
  | "createdAt"
  | "updatedAt"
>;

export class ApplicationService {
  // Submit restaurant application
  async submitApplication(userId: string, data: CreateApplicationInput) {
    const existingApplications = await applicationRepository.findByUser(userId);

    const activeStatuses = [
      APPLICATION_STATUS.SUBMITTED,
      APPLICATION_STATUS.UNDER_REVIEW,
      APPLICATION_STATUS.INFO_REQUESTED,
      APPLICATION_STATUS.RESUBMITTED,
    ];

    const hasActiveApplication = existingApplications.some((application) =>
      activeStatuses.includes(application.status as never),
    );

    if (hasActiveApplication) {
      throw new Error("You already have an active application");
    }

    return await applicationRepository.create({
      ...data,
      user: new Types.ObjectId(userId),
      status: APPLICATION_STATUS.SUBMITTED,
      isOpen: true,
      statusHistory: [
        {
          status: APPLICATION_STATUS.SUBMITTED,
          changedBy: new Types.ObjectId(userId),
          note: "Restaurant application submitted",
          changedAt: new Date(),
        },
      ],
      resubmissionCount: 0,
    });
  }

  // Get logged-in user's applications
  async getMyApplications(userId: string) {
    return await applicationRepository.findByUser(userId);
  }

  // Get a specific application
  async getMyApplicationById(applicationId: string, userId: string) {
    const application = await applicationRepository.findOneByUser(
      applicationId,
      userId,
    );

    if (!application) {
      throw new Error("Application not found");
    }

    return application;
  }

  // Update application when information is requested
  async updateApplication(
    applicationId: string,
    userId: string,
    data: Partial<CreateApplicationInput>,
  ) {
    const application = await applicationRepository.findOneByUser(
      applicationId,
      userId,
    );

    if (!application) {
      throw new Error("Application not found");
    }

    if (application.status !== APPLICATION_STATUS.INFO_REQUESTED) {
      throw new Error("Application cannot be edited at this stage");
    }

    if (application.resubmissionCount >= 5) {
      throw new Error("Maximum resubmission limit reached");
    }

    return await applicationRepository.updateByUser(applicationId, userId, {
      $set: {
        ...data,
        status: APPLICATION_STATUS.RESUBMITTED,
      },
      $inc: {
        resubmissionCount: 1,
      },
      $push: {
        statusHistory: {
          status: APPLICATION_STATUS.RESUBMITTED,
          changedBy: new Types.ObjectId(userId),
          note: "Application updated and resubmitted",
          changedAt: new Date(),
        },
      },
    });
  }
}

export const applicationService = new ApplicationService();
