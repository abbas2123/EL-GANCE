import type { IPendingUser } from "../../repositories/IPendingUserRepository.js";
import { PendingUser } from "../../entities/PendingUser.js";
import { PendingUserModel } from "../database/PendingUserModel.js";

export class MongoPendingUserRepository implements IPendingUser {
  async save(user: PendingUser): Promise<void> {
    const data = user.toPersistence();
    await PendingUserModel.create(data);
  }

  async findByEmail(email: string): Promise<PendingUser | null> {
    const document = await PendingUserModel.findOne({ email });

    if (!document) return null;

    return PendingUser.fromPersistence({
      name: document.name,
      email: document.email,
      hashedPassword: document.hashedPassword,
      createdAt: document.createdAt,
      expiresAt: document.expiresAt,
    });
  }

  async deleteByEmail(email: string): Promise<void> {
    await PendingUserModel.deleteMany({ email });
  }
}
