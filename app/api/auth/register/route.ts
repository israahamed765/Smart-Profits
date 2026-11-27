import { maybeProxyToBackend } from "@/server/http/proxy-to-backend";
import { POST as postRegister } from "@/backend/src/http/auth-register";

export const runtime = "nodejs";
export const maxDuration = 30;

export function POST(request: Request) {
  return maybeProxyToBackend(request, postRegister);
}
