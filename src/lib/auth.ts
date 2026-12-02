import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";
import { awsRegion } from "@/lib/aws";

let keySet: ReturnType<typeof createRemoteJWKSet> | undefined;

export async function getAuthenticatedTenant(request: Request): Promise<string | null> {
  const poolId = process.env.COGNITO_USER_POOL_ID;
  const clientId = process.env.COGNITO_CLIENT_ID;
  const authorization = request.headers.get("authorization");
  const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!poolId || !clientId || !token) return null;
  const issuer = `https://cognito-idp.${awsRegion}.amazonaws.com/${poolId}`;
  keySet ??= createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`));
  try {
    const { payload } = await jwtVerify(token, keySet, { issuer, audience: clientId, algorithms: ["RS256"] });
    if (payload.token_use !== "id" || typeof payload.sub !== "string") return null;
    return payload.sub;
  } catch {
    return null;
  }
}

export type AuthenticatedClaims = JWTPayload;
