import jwt, { JwtPayload, Secret, SignOptions } from "jsonwebtoken";

// create token
const createToken = (
  payload: JwtPayload,
  secret: string,
  expiresIn: SignOptions,
) => {
  const token = jwt.sign(payload, secret, { expiresIn } as SignOptions);
  return token;
};

// verify token
const verifyToken = (token: string, secret: string) => {
  try {
    const verifyedToken = jwt.verify(token, secret);
    return verifyedToken;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const jwtUtils = {
  createToken,
  verifyToken,
};
