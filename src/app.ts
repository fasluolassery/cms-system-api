import express, { type Application } from "express";
import cookieParser from "cookie-parser";
import { authRouter } from "./modules/auth/auth.routes";
import { errorHandlerMiddleware, notFoundHandler } from "./shared/middlewares";
import { userRouter } from "./modules/user/user.routes";
import { adminRouter } from "./modules/admin/admin.routes";
import { corsMiddleware } from "./config/cors.config";
import { pageRouter } from "./modules/page/page.routes";
import { pageSectionRouter } from "./modules/page-section/page-section.routes";
import { heroBannerRouter } from "./modules/hero-banner/hero-banner.routes";
import { featuredCategoriesRouter } from "./modules/featured-categories/featured-categories.routes";
import { promoBannerRouter } from "./modules/promo-banner/promo-banner.routes";
import { testimonialsRouter } from "./modules/testimonials/testimonials.routes";
import { contentBlockRouter } from "./modules/content-block/content-block.routes";
import { ctaSectionRouter } from "./modules/cta-section/cta-section.routes";
import { faqRouter } from "./modules/faq/faq.routes";
import { seoMetadataRouter } from "./modules/seo-metadata/seo-metadata.routes";
import { menuRouter } from "./modules/menu/menu.routes";
import { mediaRouter } from "./modules/media/media.routes";

export const createApp = (): Application => {
  const app = express();

  //! Security headers: enable later
  // app.use(helmet());

  //! Logging: add in prod if need
  // app.use(pinoHttp({ logger }));

  // CORS
  app.use(corsMiddleware);

  // Body parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Cookies
  app.use(cookieParser());

  // Routes
  app.use("/api/auth", authRouter);
  app.use("/api/users", userRouter);
  app.use("/api/admin", adminRouter);
  app.use("/api/pages", pageRouter);
  app.use("/api/pages/:pageId/sections", pageSectionRouter);
  app.use("/api/hero-banners", heroBannerRouter);
  app.use("/api/featured-categories", featuredCategoriesRouter);
  app.use("/api/promo-banners", promoBannerRouter);
  app.use("/api/testimonials", testimonialsRouter);
  app.use("/api/content-blocks", contentBlockRouter);
  app.use("/api/cta-sections", ctaSectionRouter);
  app.use("/api/faqs", faqRouter);
  app.use("/api/seo-metadata", seoMetadataRouter);
  app.use("/api/menus", menuRouter);
  app.use("/api/media", mediaRouter);

  // Static files
  app.use("/uploads", express.static("public/uploads"));

  // 404 handler
  app.use(notFoundHandler);

  // Global error handler
  app.use(errorHandlerMiddleware);

  return app;
};
