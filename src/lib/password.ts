import bcrypt from "bcryptjs";

// Node.js-runtime only — never import this file from middleware.ts.
// Used by the admin login API route and the seed script, both of which run
// in the standard Node.js runtime (not Edge), so bcryptjs's Node crypto
// dependency is safe here.

export async function hashPassword(plain: string) {
  return bcrypt.hash(plain, 10);
}

export async function verifyPassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash);
}
