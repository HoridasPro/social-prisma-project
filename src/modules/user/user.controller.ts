import { NextFunction, Request, Response } from "express";
import { BaseController } from "../../utils/catchasycn";
import UserServiceIntoDB from "./user.service";

import httpstatus from "http-status";
import { sendResponse } from "./../../utils/sendResponse";
import { jwtUtils } from "../../utils/jwt";
import config from "../../config";

class UserController extends BaseController {
  createUser = this.handle(
    async (req: Request, res: Response, next: NextFunction) => {
      const payload = req.body;
      const user = await UserServiceIntoDB.userCreateDB(payload);
      sendResponse(res, {
        success: true,
        statusCode: httpstatus.CREATED,
        message: "User register successfully",
        data: {
          user,
        },
      });
      // next();
    },
  );

  // get profile
  getMyProfile = this.handle(
    async (req: Request, res: Response, next: NextFunction) => {
      const { accessToken } = req.cookies;
      const verifyedToken = jwtUtils.verifyToken(
        accessToken,
        config.jwt_access_secret,
      );
      if (typeof verifyedToken === "string") {
        throw new Error(verifyedToken);
      }
      const profile = await UserServiceIntoDB.getProfileIntoDB(
        verifyedToken.id,
      );
      sendResponse(res, {
        success: true,
        statusCode: httpstatus.OK,
        message: "User profile featched successfully",
        data: { profile },
      });
    },
  );
}
export default new UserController();
