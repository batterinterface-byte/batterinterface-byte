// @ts-ignore - NextAuth v5 compatibility
import { handlers } from "@/lib/auth";

// @ts-ignore
export const GET = (req: Request) => handlers.GET?.(req);
// @ts-ignore
export const POST = (req: Request) => handlers.POST?.(req);