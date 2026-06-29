import { NextFunction, Request, Response } from "express";
import { BaseController } from "../../utils/catchasycn";
import UserServiceIntoDB from "./user.service";

import httpstatus from "http-status";
import { sendResponse } from "./../../utils/sendResponse";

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
}
export default new UserController();
