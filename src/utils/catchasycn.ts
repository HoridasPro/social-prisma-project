import { NextFunction, Request, Response } from "express";


export class BaseController {
  protected handle(fn: Function) {
    return async function (req: Request, res: Response, next: NextFunction) {
      try {
        await fn(req,res);
      } catch (error) {

      }
    };
  }
}
