import { nanoid } from "nanoid";
import { useRef } from "react";
import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "../../../server/routes/app.router";

export const trpc = createTRPCReact<AppRouter>();

export function useInquirySubmission() {
  const mutation = trpc.inquiries.create.useMutation();
  const pendingId = useRef<string | null>(null);

  return {
    isPending: mutation.isPending,
    async mutateAsync(input: Parameters<typeof mutation.mutateAsync>[0]) {
      const inquiryId = input.nawins_inquiry_id ?? input.inquiryId ?? (pendingId.current ??= nanoid());
      const result = await mutation.mutateAsync({
        contactTimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        ...input,
        email: input.email?.trim() || null,
        nawins_inquiry_id: inquiryId,
      });
      if (pendingId.current === inquiryId) pendingId.current = null;
      return result;
    },
  };
}
