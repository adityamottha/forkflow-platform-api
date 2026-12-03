import type { RequestHandler } from "express";

import { ApiError } from "../utils/apiError.js";

export const authorizeRole = (...allowedRoles: string[]): RequestHandler => {
  return (req, _res, next) => {
    const userRole = req.user?.role;

    if (!userRole) {
      return next(new ApiError(401, "Unauthorized access"));
    }

    if (!allowedRoles.includes(userRole)) {
      return next(
        new ApiError(403, "You do not have permission to access this resource"),
      );
    }

    next();
  };
};
