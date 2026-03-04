export const TYPES = {
  // Shared
  PrismaService: Symbol.for("PrismaService"),
  Logger: Symbol.for("Logger"),

  // User Module
  UserRepository: Symbol.for("UserRepository"),
  UserService: Symbol.for("UserService"),
  UserController: Symbol.for("UserController"),

  // Auth Module
  AuthService: Symbol.for("AuthService"),
  AuthController: Symbol.for("AuthController"),
};
