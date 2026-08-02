import { randomUUID } from "node:crypto";

export type UserRole = "USER" | "ADMIN";

export interface CreateUserProps {
  name: string;
  email: string;
  hashedPassword: string;
}

export interface UserPersistenceProps {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class User {
  private constructor(
    private readonly id: string,
    private name: string,
    private email: string,
    private password: string,
    private role: UserRole,
    private isVerified: boolean,
    private readonly createdAt: Date,
    private updatedAt: Date,
  ) {}
  static create(props: CreateUserProps): User {
    if (props.name.trim() === "") {
      throw new Error("Name is required");
    }

    if (props.email.trim() === "") {
      throw new Error("Email is required");
    }

    if (props.hashedPassword.trim() === "") {
      throw new Error("Password is required");
    }
    const id = randomUUID();

    const now = new Date();
    const name = props.name.trim();

    const email = props.email.trim().toLowerCase();
    return new User(
      id,
      name,
      email,
      props.hashedPassword,
      "USER",
      false,
      now,
      now,
    );
  }

  static fromPersistence(props: UserPersistenceProps): User {
    return new User(
      props.id,
      props.name,
      props.email,
      props.password,
      props.role,
      props.isVerified,
      props.createdAt,
      props.updatedAt,
    );
  }
  toPersistence(): UserPersistenceProps {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role,
      isVerified: this.isVerified,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
    
  }
  
}
