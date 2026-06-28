import bcrypt from "bcryptjs";
import { prisma } from "../../lib/prisma";
import config from "../../config";
import { userServiceInterface } from "./user.interface";

class UserServiceIntoDB {
  async userCreateDB(payload: userServiceInterface) {
    const { name, email, password, profilePhoto } = payload;
    const isUserExit = await prisma.user.findUnique({
      where: { email },
    });
    if (isUserExit) {
      throw new Error("User already exit");
    }

    const hasedPassword = await bcrypt.hash(
      password,
      Number(config.bcrypt_salt_sounds),
    );
    const createUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hasedPassword,
      },
    });
    await prisma.profile.create({
      data: {
        userId: createUser.id,
        profilePhoto,
      },
    });

    const user = await prisma.user.findUnique({
      where: {
        id: createUser.id,
        email: createUser.email || email,
      },
      omit: {
        password: true,
      },
      include: {
        profile: true,
      },
    });
    return user;
  }
}
export default new UserServiceIntoDB();
