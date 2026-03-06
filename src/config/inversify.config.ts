import "reflect-metadata";
import { Container } from "inversify";
import type { PrismaClient } from "@prisma/client";
import { TYPES } from "../constants/types";
import { logger } from "../shared/logger/logger";
import { prisma } from "./prisma.config";

// Modules
import { UserRepository } from "../modules/user/user.repository";
import { UserService } from "../modules/user/user.service";
import { UserController } from "../modules/user/user.controller";
import { AuthService } from "../modules/auth/auth.service";
import { AuthController } from "../modules/auth/auth.controller";
import { type IUserRepository } from "../modules/user/interfaces/user-repository.interface";
import { type IUserService } from "../modules/user/interfaces/user-service.interface";
import { type IUserController } from "../modules/user/interfaces/user-controller.interface";
import { type IAuthService } from "../modules/auth/interfaces/auth-service.interface";
import { type IAuthController } from "../modules/auth/interfaces/auth-controller.interface";

const container = new Container();

// Shared
container.bind<PrismaClient>(TYPES.PrismaService).toConstantValue(prisma);
container.bind(TYPES.Logger).toConstantValue(logger);

// User Module
container.bind<IUserRepository>(TYPES.UserRepository).to(UserRepository);
container.bind<IUserService>(TYPES.UserService).to(UserService);
container.bind<IUserController>(TYPES.UserController).to(UserController);

// Auth Module
container.bind<IAuthService>(TYPES.AuthService).to(AuthService);
container.bind<IAuthController>(TYPES.AuthController).to(AuthController);

export { container };
