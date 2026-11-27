import { maybeProxyToBackend } from "@/server/http/proxy-to-backend";
import { POST as postAnalyze } from "@/backend/src/http/analyze-post";

export const runtime = "nodejs";
export const maxDuration = 60;

export function POST(request: Request) {
  return maybeProxyToBackend(request, postAnalyze);
}
