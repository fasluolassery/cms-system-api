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

export const UpdateHeroBannerSchema = z.object({
  title: z.string().min(1, "Title is required").optional(),
  subtitle: z.string().optional(),
  desktopImage: z.uuid("Invalid desktop image URL").optional(),
  mobileImage: z.uuid("Invalid mobile image URL").optional(),
  buttonText: z.string().optional(),
  buttonUrl: buttonLinkSchema.optional(),
  isActive: z.boolean().optional(),
});

export type UpdateHeroBannerDto = z.infer<typeof UpdateHeroBannerSchema>;
