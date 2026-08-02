import type { IUserRepository } from "../../repositories/IUserRepository.js";
import { User } from "../../entities/User.js";
import { UserModel } from "../database/UserModel.js";

export class MongoUserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const document = await UserModel.findOne({ email }).select("+password");

    if (!document) {
      return null;
    }

    return User.fromPersistence({
      id: document._id.toString(),
      name: document.name,
      email: document.email,
      password: document.password,
      role: document.role,
      isVerified: document.isVerified,
      createdAt: document.createdAt,
      updatedAt: document.updatedAt,
    });
  }
  async save(user: User): Promise<void> {
    const data = user.toPersistence();
    await UserModel.create(data);
  }
}
