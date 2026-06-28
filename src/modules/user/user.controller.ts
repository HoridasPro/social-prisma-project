import { Request, Response } from "express";
import { BaseController } from "../../utils/catchasycn";
import UserServiceIntoDB from "./user.service";

import httpstatus from "http-status";

class UserController extends BaseController {
  createUser = this.handle(async (req: Request, res: Response) => {
    const payload = req.body;
    const user = await UserServiceIntoDB.userCreateDB(payload);

    res.status(httpstatus.CREATED).json({
      success: true,
      statusCode: httpstatus.CREATED,
      message: "User registed successfully",
      data: {
        user,
      },
    });
  });
}
export default new UserController();
