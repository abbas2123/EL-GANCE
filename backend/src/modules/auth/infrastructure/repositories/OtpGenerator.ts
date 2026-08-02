import { randomInt } from "node:crypto";
import type { IOtpGenerator } from "../../repositories/IOtpGenerator.js";

export class RandomOtpGenerator implements IOtpGenerator {
  generate(length = 6): string {
    const min = Math.pow(10, length - 1);
    const max = Math.pow(10, length) - 1;
    return String(randomInt(min, max + 1));
  }
}
