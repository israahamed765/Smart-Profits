import { maybeProxyToBackend } from "@/server/http/proxy-to-backend";
import { POST as postReportsExport } from "@/backend/src/http/reports-export-post";

export const runtime = "nodejs";
export const maxDuration = 60;

export function POST(request: Request) {
  return maybeProxyToBackend(request, postReportsExport);
}
