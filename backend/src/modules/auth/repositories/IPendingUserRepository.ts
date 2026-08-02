
import { PendingUser } from "../entities/PendingUser.js";

export interface IPendingUser {
  save(user: PendingUser): Promise<void>;
  findByEmail(email: string): Promise<PendingUser | null>;
  deleteByEmail(email: string): Promise<void>;
}