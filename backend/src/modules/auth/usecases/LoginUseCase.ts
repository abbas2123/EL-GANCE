import type { IUserRepository } from "../repositories/IUserRepository.js";
import type { IPasswordHasher } from "../repositories/IPasswordHasher.js";
import type { IJwtTokenService } from "../repositories/IJwtTokenService.js";
import type { LoginRequestDTO } from "../dtos/LoginRequestDTO.js";
import { AppError } from "../../../errors/AppError.js";

export class LoginUseCase {
  constructor(
    private userRepository: IUserRepository,
    private passwordHasher: IPasswordHasher,
    private jwtTokenService: IJwtTokenService,
  ) {}

  async execute(dto: LoginRequestDTO) {
    const email = dto.email.trim().toLowerCase();

    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new AppError(401, "Invalid credentials.");
    }

    const userPersistence = user.toPersistence();
    const isPasswordValid = await this.passwordHasher.compare(
      dto.password,
      userPersistence.password,
    );

    if (!isPasswordValid) {
      throw new AppError(401, "Invalid credentials.");
    }

    const tokens = this.jwtTokenService.generateTokenPair({
      userId: userPersistence.id,
      email: userPersistence.email,
      role: userPersistence.role,
    });

    return {
      success: true,
      message: "Login successful.",
      tokens,
      user: {
        id: userPersistence.id,
        name: userPersistence.name,
        email: userPersistence.email,
        role: userPersistence.role,
      },
    };
  }
}
