import { Response } from "express";

export const getValidatedData = <T>(
  res: Response
): T => {
  return res.locals.validationData as T;
};