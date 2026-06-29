import { NextFunction, Request, Response } from "express";
import { BaseController } from "../utils/catchasycn";
import authService from "./auth.service";
import { sendResponse } from "../utils/sendResponse";
import httpstatus from "http-status";

class authController extends BaseController {
  userLogin = this.handle(
    async (req: Request, res: Response, next: NextFunction) => {
      const payload = req.body;
      const loginUser = await authService.userLoginDB(payload);
      sendResponse(res, {
        success: true,
        statusCode: httpstatus.OK,
        message: "User login successfully",
        data: { user: loginUser },
      });
    },
  );
}
export default new authController();
