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

export const CreateContentBlockSchema = z.object({
  pageSectionId: z.string().uuid("Invalid page section ID"),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  content: z.string().min(1, "Content is required"),
  mediaAssetId: z.string().uuid("Invalid media asset ID").optional(),
  imagePosition: z.enum(["Left", "Right"]).default("Left"),
  buttonText: z.string().optional(),
  buttonUrl: buttonLinkSchema.optional(),
  isActive: z.boolean().default(true),
});

export type CreateContentBlockDto = z.infer<typeof CreateContentBlockSchema>;
