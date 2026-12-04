import mongoose, { type Model } from "mongoose";

import type { IRestaurantApplication } from "./application.types.js";
import { restaurantApplicationSchema } from "./application.schema.js";

export const RestaurantApplication =
  (mongoose.models.RestaurantApplication as
    Model<IRestaurantApplication> | undefined) ??
  mongoose.model<IRestaurantApplication>(
    "RestaurantApplication",
    restaurantApplicationSchema,
  );
// Applicant submits
// const app = await RestaurantApplication.create({
//   user: req.user._id,
//   restaurantName: "Tandoori Flames",
//   ownerName: "Ravi Kumar",
//   contactPhone: "+17801234567",
//   cuisineTypes: ["North Indian", "Mughlai"],
//   address: { line1: "123 Main Street", city: "Stony Plain", province: "AB", country: "CA" },
// });

// // Admin picks it up for review
// app.transitionTo("under_review", { by: admin._id });
// await app.save();

// // Admin approves (then create the Restaurant doc + grant role in the same transaction)
// app.transitionTo("approved", { by: admin._id, note: "Details verified" });
// app.restaurant = newRestaurant._id;
// await app.save();
// */
