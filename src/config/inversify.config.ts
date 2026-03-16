import "reflect-metadata";
import { Container } from "inversify";
import type { PrismaClient } from "@prisma/client";
import { TYPES } from "../constants/types";
import { logger } from "../shared/logger/logger";
import { prisma } from "./prisma.config";

// Modules
import { UserRepository } from "../modules/user/user.repository";
import { UserService } from "../modules/user/user.service";
import { UserController } from "../modules/user/user.controller";
import { AuthService } from "../modules/auth/auth.service";
import { AuthController } from "../modules/auth/auth.controller";
import { AdminController } from "../modules/admin/admin.controller";
import { AdminService } from "../modules/admin/admin.service";
import { PageRepository } from "../modules/page/page.repository";
import { PageService } from "../modules/page/page.service";
import { PageController } from "../modules/page/page.controller";
import { PageSectionRepository } from "../modules/page-section/page-section.repository";
import { PageSectionService } from "../modules/page-section/page-section.service";
import { PageSectionController } from "../modules/page-section/page-section.controller";
import { HeroBannerRepository } from "../modules/hero-banner/hero-banner.repository";
import { HeroBannerService } from "../modules/hero-banner/hero-banner.service";
import { HeroBannerController } from "../modules/hero-banner/hero-banner.controller";
import { FeaturedCategoriesRepository } from "../modules/featured-categories/featured-categories.repository";
import { FeaturedCategoriesService } from "../modules/featured-categories/featured-categories.service";
import { FeaturedCategoriesController } from "../modules/featured-categories/featured-categories.controller";
import { PromoBannerRepository } from "../modules/promo-banner/promo-banner.repository";
import { PromoBannerService } from "../modules/promo-banner/promo-banner.service";
import { PromoBannerController } from "../modules/promo-banner/promo-banner.controller";
import { TestimonialsRepository } from "../modules/testimonials/testimonials.repository";
import { TestimonialsService } from "../modules/testimonials/testimonials.service";
import { TestimonialsController } from "../modules/testimonials/testimonials.controller";
import { ContentBlockRepository } from "../modules/content-block/content-block.repository";
import { ContentBlockService } from "../modules/content-block/content-block.service";
import { ContentBlockController } from "../modules/content-block/content-block.controller";
import { CtaSectionRepository } from "../modules/cta-section/cta-section.repository";
import { CtaSectionService } from "../modules/cta-section/cta-section.service";
import { CtaSectionController } from "../modules/cta-section/cta-section.controller";
import { FaqRepository } from "../modules/faq/faq.repository";
import { FaqService } from "../modules/faq/faq.service";
import { FaqController } from "../modules/faq/faq.controller";
import { SeoMetadataRepository } from "../modules/seo-metadata/seo-metadata.repository";
import { SeoMetadataService } from "../modules/seo-metadata/seo-metadata.service";
import { SeoMetadataController } from "../modules/seo-metadata/seo-metadata.controller";
import { MenuRepository } from "../modules/menu/menu.repository";
import { MenuService } from "../modules/menu/menu.service";
import { MenuController } from "../modules/menu/menu.controller";
import { MediaRepository } from "../modules/media/media.repository";
import { MediaService } from "../modules/media/media.service";
import { MediaController } from "../modules/media/media.controller";
import type { IAdminController, IAdminService } from "../modules/admin/interfaces";
import type { IUserController, IUserRepository, IUserService } from "../modules/user/interfaces";
import type { IAuthController, IAuthService } from "../modules/auth/interfaces";
import type { IPageController, IpageService } from "../modules/page/interfaces";
import type {
  IPageSectionController,
  IPageSectionRepository,
  IPageSectionService,
} from "../modules/page-section/interfaces";
import type {
  IHeroBannerController,
  IHeroBannerRepository,
  IHeroBannerService,
} from "../modules/hero-banner/interfaces";
import type {
  IFeaturedCategoriesController,
  IFeaturedCategoriesRepository,
  IFeaturedCategoriesService,
} from "../modules/featured-categories/interfaces";
import type {
  IPromoBannerController,
  IPromoBannerRepository,
  IPromoBannerService,
} from "../modules/promo-banner/interfaces";
import type {
  ITestimonialsController,
  ITestimonialsRepository,
  ITestimonialsService,
} from "../modules/testimonials/interfaces";
import type {
  IContentBlockController,
  IContentBlockRepository,
  IContentBlockService,
} from "../modules/content-block/interfaces";
import type {
  ICtaSectionController,
  ICtaSectionRepository,
  ICtaSectionService,
} from "../modules/cta-section/interfaces";
import type { IFaqController, IFaqRepository, IFaqService } from "../modules/faq/interfaces";
import type {
  ISeoMetadataController,
  ISeoMetadataRepository,
  ISeoMetadataService,
} from "../modules/seo-metadata/interfaces";
import type { IMenuController, IMenuRepository, IMenuService } from "../modules/menu/interfaces";
import type {
  IMediaController,
  IMediaRepository,
  IMediaService,
} from "../modules/media/interfaces";

const container = new Container();

// Shared
container.bind<PrismaClient>(TYPES.PrismaService).toConstantValue(prisma);
container.bind(TYPES.Logger).toConstantValue(logger);

// User Module
container.bind<IUserRepository>(TYPES.UserRepository).to(UserRepository);
container.bind<IUserService>(TYPES.UserService).to(UserService);
container.bind<IUserController>(TYPES.UserController).to(UserController);

// Auth Module
container.bind<IAuthService>(TYPES.AuthService).to(AuthService);
container.bind<IAuthController>(TYPES.AuthController).to(AuthController);

// Admin Module
container.bind<IAdminController>(TYPES.AdminController).to(AdminController);
container.bind<IAdminService>(TYPES.AdminService).to(AdminService);

// Page Module
container.bind<PageRepository>(TYPES.PageRepository).to(PageRepository);
container.bind<IpageService>(TYPES.PageService).to(PageService);
container.bind<IPageController>(TYPES.PageController).to(PageController);

// PageSection Module
container.bind<IPageSectionRepository>(TYPES.PageSectionRepository).to(PageSectionRepository);
container.bind<IPageSectionService>(TYPES.PageSectionService).to(PageSectionService);
container.bind<IPageSectionController>(TYPES.PageSectionController).to(PageSectionController);

// HeroBanner Module
container.bind<IHeroBannerRepository>(TYPES.HeroBannerRepository).to(HeroBannerRepository);
container.bind<IHeroBannerService>(TYPES.HeroBannerService).to(HeroBannerService);
container.bind<IHeroBannerController>(TYPES.HeroBannerController).to(HeroBannerController);

// FeaturedCategories Module
container
  .bind<IFeaturedCategoriesRepository>(TYPES.FeaturedCategoriesRepository)
  .to(FeaturedCategoriesRepository);
container
  .bind<IFeaturedCategoriesService>(TYPES.FeaturedCategoriesService)
  .to(FeaturedCategoriesService);
container
  .bind<IFeaturedCategoriesController>(TYPES.FeaturedCategoriesController)
  .to(FeaturedCategoriesController);

// PromoBanner Module
container.bind<IPromoBannerRepository>(TYPES.PromoBannerRepository).to(PromoBannerRepository);
container.bind<IPromoBannerService>(TYPES.PromoBannerService).to(PromoBannerService);
container.bind<IPromoBannerController>(TYPES.PromoBannerController).to(PromoBannerController);

// Testimonials Module
container.bind<ITestimonialsRepository>(TYPES.TestimonialsRepository).to(TestimonialsRepository);
container.bind<ITestimonialsService>(TYPES.TestimonialsService).to(TestimonialsService);
container.bind<ITestimonialsController>(TYPES.TestimonialsController).to(TestimonialsController);

// ContentBlock Module
container.bind<IContentBlockRepository>(TYPES.ContentBlockRepository).to(ContentBlockRepository);
container.bind<IContentBlockService>(TYPES.ContentBlockService).to(ContentBlockService);
container.bind<IContentBlockController>(TYPES.ContentBlockController).to(ContentBlockController);

// CtaSection Module
container.bind<ICtaSectionRepository>(TYPES.CtaSectionRepository).to(CtaSectionRepository);
container.bind<ICtaSectionService>(TYPES.CtaSectionService).to(CtaSectionService);
container.bind<ICtaSectionController>(TYPES.CtaSectionController).to(CtaSectionController);

// Faq Module
container.bind<IFaqRepository>(TYPES.FaqRepository).to(FaqRepository);
container.bind<IFaqService>(TYPES.FaqService).to(FaqService);
container.bind<IFaqController>(TYPES.FaqController).to(FaqController);

// SeoMetadata Module
container.bind<ISeoMetadataRepository>(TYPES.SeoMetadataRepository).to(SeoMetadataRepository);
container.bind<ISeoMetadataService>(TYPES.SeoMetadataService).to(SeoMetadataService);
container.bind<ISeoMetadataController>(TYPES.SeoMetadataController).to(SeoMetadataController);

// Menu Module
container.bind<IMenuRepository>(TYPES.MenuRepository).to(MenuRepository);
container.bind<IMenuService>(TYPES.MenuService).to(MenuService);
container.bind<IMenuController>(TYPES.MenuController).to(MenuController);

// Media Module
container.bind<IMediaRepository>(TYPES.MediaRepository).to(MediaRepository);
container.bind<IMediaService>(TYPES.MediaService).to(MediaService);
container.bind<IMediaController>(TYPES.MediaController).to(MediaController);

export { container };
