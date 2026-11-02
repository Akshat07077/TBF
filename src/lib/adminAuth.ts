/** Admin credentials live in env + Postgres User (role ADMIN). Prefer ADMIN_EMAIL / ADMIN_PASSWORD. */
export const ADMIN_ID = "admin";
export const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_HINT ?? "set in .env";
