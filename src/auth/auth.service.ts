import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";
import { IloginInteface } from "./auth.interface";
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
    return user;
  }
}
export default new LoginUserIntoDB();
