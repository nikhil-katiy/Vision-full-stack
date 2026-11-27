declare global {
  namespace Express {
    interface Locals {
      validationData?: unknown;
    }
  }
}

export {};