import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";
import { IloginInteface } from "./auth.interface";
import { SignOptions } from "jsonwebtoken";
 
import { jwtUtils } from "../utils/jwt";
import config from "../config";

class LoginUserIntoDB {
  async userLoginDB(payload: IloginInteface) {
    const { email, password } = payload;
    const user = await prisma.user.findUniqueOrThrow({
      where: { email },
    });

    const isPasswordMatched = await bcrypt.compare(password, user.password);
    if (!isPasswordMatched) {
      throw new Error("Password is not matched");
    }
    console.log("Access Secret:", config.jwt_access_secret);
    console.log("Refresh Secret:", config.jwt_refresh_secret);
    const jwtPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
    // accesstoken
    const accessToken = jwtUtils.createToken(
      jwtPayload,
      config.jwt_access_secret,
      config.jwt_access_expires_in as SignOptions,
    );

    // refresh token
    const refreshToken = jwtUtils.createToken(
      jwtPayload,
      config.jwt_refresh_secret,
      config.jwt_refresh_expires_in as SignOptions,
    );
    console.log(accessToken, refreshToken);

    return {
      accessToken,
      refreshToken,
    };
  }
}
export default new LoginUserIntoDB();
