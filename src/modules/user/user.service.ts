import bcrypt from "bcryptjs";
import { prisma } from "../../lib/prisma";
import config from "../../config";
import { userServiceInterface } from "./user.interface";

class UserServiceIntoDB {
  async userCreateDB(payload: userServiceInterface) {
    const { name, email, password, profilePhoto, bio } = payload;
    const isUserExit = await prisma.user.findUnique({
      where: { email },
    });
    if (isUserExit) {
      throw new Error("User already exists");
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
        profile: {
          create: {
            profilePhoto,
            bio,
          },
        },
      },
    });

    const user = await prisma.user.findUnique({
      where: {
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

  // get profile
  async getProfileIntoDB(userId: string) {
    const userProfile = await prisma.user.findUniqueOrThrow({
      where: { id: userId },
      omit: { password: true },
      include: {
        profile: true,
      },
    });
    return userProfile;
  }
}
export default new UserServiceIntoDB();
