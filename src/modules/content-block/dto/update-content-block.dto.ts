import { z } from "zod";

const buttonLinkSchema = z
  .string()
  .trim()
  .refine(
    (value) => {
      if (!value) {
        return false;
      }

      if (value.startsWith("/")) {
        return true;
      }

      return z.url().safeParse(value).success;
    },
    { message: "Button link must be a valid absolute URL or internal path" },
  );

export const UpdateContentBlockSchema = z.object({
  title: z.string().min(1).optional(),
  subtitle: z.string().optional(),
  content: z.string().min(1).optional(),
  mediaAssetId: z.string().uuid().optional(),
  imagePosition: z.enum(["Left", "Right"]).optional(),
  buttonText: z.string().optional(),
  buttonUrl: buttonLinkSchema.optional(),
  isActive: z.boolean().optional(),
});

export type UpdateContentBlockDto = z.infer<typeof UpdateContentBlockSchema>;
