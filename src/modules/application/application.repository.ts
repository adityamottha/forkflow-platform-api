import { Types, type UpdateQuery } from "mongoose";

import { RestaurantApplication } from "./application.model.js";
import type { IRestaurantApplication } from "./application.types.js";
import type { ApplicationStatus } from "./application.types.js";

// Create application
const create = async (data: IRestaurantApplication) => {
  return await RestaurantApplication.create(data);
};

// Find application by ID
const findById = async (applicationId: string) => {
  return await RestaurantApplication.findById(applicationId);
};

// Find application by user ID
const findByUser = async (userId: string) => {
  return await RestaurantApplication.find({ user: userId })
    .sort({ createdAt: -1 })
    .exec();
};

// Find user's application by ID
const findOneByUser = async (applicationId: string, userId: string) => {
  return await RestaurantApplication.findOne({
    _id: applicationId,
    user: userId,
  }).exec();
};

// Find application by ID and update
const updateById = async (
  applicationId: string,
  updateData: UpdateQuery<IRestaurantApplication>,
) => {
  return await RestaurantApplication.findByIdAndUpdate(
    applicationId,
    updateData,
    {
      new: true,
      runValidators: true,
    },
  ).exec();
};

// Find application by ID and user ID, then update
const updateByUser = async (
  applicationId: string,
  userId: string,
  updateData: UpdateQuery<IRestaurantApplication>,
) => {
  return await RestaurantApplication.findOneAndUpdate(
    {
      _id: applicationId,
      user: userId,
    },
    updateData,
    {
      new: true,
      runValidators: true,
    },
  ).exec();
};

// Find applications with filters
interface IApplicationFilters {
  status?: ApplicationStatus;
  user?: string;
  page?: number;
  limit?: number;
}

const findAll = async (filters: IApplicationFilters) => {
  const { status, user, page = 1, limit = 10 } = filters;

  const query: {
    status?: ApplicationStatus;
    user?: Types.ObjectId;
  } = {};

  if (status) {
    query.status = status;
  }

  if (user && Types.ObjectId.isValid(user)) {
    query.user = new Types.ObjectId(user);
  }

  const skip = (page - 1) * limit;

  const [applications, total] = await Promise.all([
    RestaurantApplication.find(query)
      .populate("user", "name email")
      .populate("review.reviewedBy", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec(),

    RestaurantApplication.countDocuments(query).exec(),
  ]);

  return {
    applications,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};

// Find applications by status
const findByStatus = async (status: ApplicationStatus) => {
  return await RestaurantApplication.find({ status })
    .sort({ createdAt: -1 })
    .exec();
};

// Count applications by status
const countByStatus = async (status: ApplicationStatus) => {
  return await RestaurantApplication.countDocuments({ status }).exec();
};

export const applicationRepository = {
  create,
  findById,
  findByUser,
  findOneByUser,
  updateById,
  updateByUser,
  findAll,
  findByStatus,
  countByStatus,
};
