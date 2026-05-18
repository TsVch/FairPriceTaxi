import jwt from "jsonwebtoken";
import type { Role } from "./types";
const secret = process.env.JWT_SECRET ?? "taximeter-pro-dev-secret";
export function signDemoToken(sub: string, role: Role) { return jwt.sign({ sub, role }, secret, { expiresIn: "7d" }); }
export function verifyToken(token: string) { return jwt.verify(token, secret) as { sub: string; role: Role }; }
