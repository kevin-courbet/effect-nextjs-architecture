import { Brand, Effect } from "effect";

// Branded UserId type for type safety
export type UserId = string & Brand.Brand<"UserId">;
export const UserId = Brand.nominal<UserId>();

// Simulated auth — in production this reads session cookies/tokens from headers
export const getUserId = (): Effect.Effect<UserId> =>
  Effect.succeed(UserId("user_demo_123"));
