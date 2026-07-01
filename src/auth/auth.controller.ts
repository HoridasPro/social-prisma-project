import { NextFunction, Request, Response } from "express";
import { BaseController } from "../utils/catchasycn";
import authService from "./auth.service";
import { sendResponse } from "../utils/sendResponse";
import httpstatus from "http-status";

class authController extends BaseController {
  userLogin = this.handle(
    async (req: Request, res: Response, next: NextFunction) => {
      const payload = req.body;
      const { accessToken, refreshToken } =
        await authService.userLoginDB(payload);

      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: "none",
        maxAge: 1000 * 60 * 60 * 24,
      });
      res.cookie("refreshtoken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: "none",
        maxAge: 1000 * 60 * 60 * 24 * 7,
      });

      sendResponse(res, {
        success: true,
        statusCode: httpstatus.OK,
        message: "User login successfully",
        data: { accessToken, refreshToken },
      });
    },
  );
}
export default new authController();
