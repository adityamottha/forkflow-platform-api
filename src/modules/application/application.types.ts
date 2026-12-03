import type { Types } from "mongoose";
import type { APPLICATION_STATUS } from "./application.Constants.js";

export type ApplicationStatus =
  (typeof APPLICATION_STATUS)[keyof typeof APPLICATION_STATUS];

export interface IStatusHistory {
  status: ApplicationStatus;
  changedBy: Types.ObjectId;
  note?: string;
  changedAt?: Date;
}

export interface IRestaurantApplicationAddress {
  line1: string;
  line2?: string;
  city: string;
  province?: string;
  postalCode?: string;
  country: string;

  location?: {
    type: "Point";
    coordinates: [number, number]; // [longitude, latitude]
  };
}

export interface IApplicationReview {
  reviewedBy?: Types.ObjectId;
  reviewedAt?: Date;
  rejectionReason?: string;
  infoRequested?: string;
}

export interface IRestaurantApplication {
  user: Types.ObjectId;

  restaurantName: string;
  ownerName: string;
  contactPhone: string;
  contactEmail?: string;
  description?: string;

  cuisineTypes: string[];

  address: IRestaurantApplicationAddress;

  status: ApplicationStatus;
  isOpen: boolean;

  statusHistory: IStatusHistory[];

  review?: IApplicationReview;

  resubmissionCount: number;

  restaurant?: Types.ObjectId;

  createdAt?: Date;
  updatedAt?: Date;
}
