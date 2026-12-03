import { Schema } from "mongoose";

import type {
  IRestaurantApplication,
  IStatusHistory,
} from "./application.types.js";

import {
  APPLICATION_STATUS,
  APPLICATION_STATUS_VALUES,
  APPLICATION_LIMITS,
  DEFAULT_APPLICATION_COUNTRY,
} from "./application.Constants.js";

// Status History Schema
export const statusHistorySchema = new Schema<IStatusHistory>(
  {
    status: {
      type: String,
      enum: APPLICATION_STATUS_VALUES,
      required: true,
    },

    changedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    note: {
      type: String,
      trim: true,
      maxlength: APPLICATION_LIMITS.NOTE,
    },

    changedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

// Restaurant Application Schema
export const restaurantApplicationSchema = new Schema<IRestaurantApplication>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    restaurantName: {
      type: String,
      required: true,
      trim: true,
      maxlength: APPLICATION_LIMITS.RESTAURANT_NAME,
    },

    ownerName: {
      type: String,
      required: true,
      trim: true,
      maxlength: APPLICATION_LIMITS.OWNER_NAME,
    },

    contactPhone: {
      type: String,
      required: true,
      trim: true,
    },

    contactEmail: {
      type: String,
      trim: true,
      lowercase: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: APPLICATION_LIMITS.DESCRIPTION,
    },

    cuisineTypes: {
      type: [String],
      required: true,
      validate: [
        {
          validator: (v: string[]) => v.length > 0,
          message: "At least one cuisine type is required",
        },
        {
          validator: (v: string[]) =>
            v.every((item) => item.trim().length > 0) &&
            new Set(v.map((item) => item.toLowerCase())).size === v.length,
          message: "Cuisine types must be non-empty and unique",
        },
      ],
    },

    address: {
      line1: {
        type: String,
        required: true,
        trim: true,
      },

      line2: {
        type: String,
        trim: true,
      },

      city: {
        type: String,
        required: true,
        trim: true,
      },

      province: {
        type: String,
        trim: true,
      },

      postalCode: {
        type: String,
        trim: true,
      },

      country: {
        type: String,
        required: true,
        trim: true,
        default: DEFAULT_APPLICATION_COUNTRY,
      },

      location: {
        type: {
          type: String,
          enum: ["Point"],
          default: "Point",
        },

        coordinates: {
          type: [Number],
          validate: {
            validator: (v: number[]) => {
              if (!Array.isArray(v) || v.length !== 2) {
                return false;
              }

              const [longitude, latitude] = v;

              if (longitude === undefined || latitude === undefined) {
                return false;
              }

              return (
                Number.isFinite(longitude) &&
                Number.isFinite(latitude) &&
                longitude >= -180 &&
                longitude <= 180 &&
                latitude >= -90 &&
                latitude <= 90
              );
            },
            message: "Invalid GeoJSON coordinates",
          },
        },
      },
    },

    status: {
      type: String,
      enum: APPLICATION_STATUS_VALUES,
      default: APPLICATION_STATUS.SUBMITTED,
      index: true,
    },

    isOpen: {
      type: Boolean,
      default: true,
    },

    statusHistory: {
      type: [statusHistorySchema],
      default: [],
    },

    review: {
      reviewedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
      },

      reviewedAt: Date,

      rejectionReason: {
        type: String,
        trim: true,
        maxlength: APPLICATION_LIMITS.NOTE,
      },

      infoRequested: {
        type: String,
        trim: true,
        maxlength: APPLICATION_LIMITS.NOTE,
      },
    },

    resubmissionCount: {
      type: Number,
      default: 0,
      min: 0,
      max: APPLICATION_LIMITS.MAX_RESUBMISSIONS,
    },

    restaurant: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
    },
  },
  {
    timestamps: true,
  },
);

// Geospatial Index
restaurantApplicationSchema.index({
  "address.location": "2dsphere",
});
