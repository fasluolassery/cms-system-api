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

export const CreateHeroBannerSchema = z
  .object({
    pageSectionId: z.uuid({ message: "Invalid page section ID" }),
    title: z.string().min(1, "Title is required"),
    subtitle: z.string().optional(),
    desktopImage: z.uuid({ message: "Invalid desktop image id" }),
    mobileImage: z.uuid({ message: "Invalid mobile image id" }).optional(),
    buttonText: z.string().optional(),
    buttonUrl: buttonLinkSchema.optional(),
    isActive: z.boolean().default(true),
  })
  .refine(
    (data) => {
      if (data.buttonText && !data.buttonUrl) return false;
      return true;
    },
    { message: "buttonUrl required when buttonText is provided" },
  );

export type CreateHeroBannerDto = z.infer<typeof CreateHeroBannerSchema>;
