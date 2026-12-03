import type { ApplicationStatus } from "./application.model.js";
import { Types } from "mongoose";
// status types
export interface IStatusHistory {
  status: ApplicationStatus;
  changedBy: Types.ObjectId;
  note?: string;
  changedAt: Date;
}

// restaurant application types
export interface IRestaurantApplication extends Document {
  user: Types.ObjectId;
  restaurantName: string;
  ownerName: string;
  contactPhone: string;
  contactEmail?: string;
  description?: string;
  cuisineTypes: string[];
  address: {
    line1: string;
    line2?: string;
    city: string;
    province?: string;
    postalCode?: string;
    country: string;
    location?: { type: "Point"; coordinates: [number, number] }; // [lng, lat]
  };
  status: ApplicationStatus;
  isOpen: boolean; // derived from status, used by the unique index
  statusHistory: IStatusHistory[];
  review: {
    reviewedBy?: Types.ObjectId;
    reviewedAt?: Date;
    rejectionReason?: string;
    infoRequested?: string; // what the admin asked for in needs_info
  };
  resubmissionCount: number;
  restaurant?: Types.ObjectId; // set when approved
  createdAt: Date;
  updatedAt: Date;

  transitionTo(
    next: ApplicationStatus,
    opts: { by: Types.ObjectId; note?: string },
  ): void;
}
