import { Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../../config";
import { inject, injectable } from "inversify";
import { IPageController, IpageService } from "./interfaces";
import { ResponseMessages, StatusCodes, TYPES } from "../../constants";
import { NotFoundError } from "../../shared/errors/not-found.error";
import { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils";
import { CreatePageDto } from "./dto/create-page.dto";
import { UpdatePageDto } from "./dto/update-page.dto";

@injectable()
export class PageController implements IPageController {
  constructor(@inject(TYPES.PageService) private pageService: IpageService) {}

  async createPage(req: AuthRequest, res: Response): Promise<void> {
    const result = await this.pageService.createPage(req.body as CreatePageDto, req.user!.id);
    sendSuccess(res, ResponseMessages.PAGE.PAGE_CREATED_SUCCESS, result, StatusCodes.CREATED);
  }

  async getAllPages(_req: AuthRequest, res: Response): Promise<void> {
    const result = await this.pageService.getAllPages();
    sendSuccess(res, ResponseMessages.PAGE.PAGES_FETCHED_SUCCESS, result, StatusCodes.OK);
  }

  async searchPages(req: AuthRequest, res: Response): Promise<void> {
    const q = (req.query.q as string) || (req.query.query as string) || "";
    const result = await this.pageService.searchPages(q);
    sendSuccess(res, ResponseMessages.PAGE.PAGES_FETCHED_SUCCESS, result, StatusCodes.OK);
  }

  async getPageBySlug(req: AuthRequest, res: Response): Promise<void> {
    const slug = req.params.slug as string;
    const result = await this.pageService.getPageBySlug(slug);

    // If a preview token is provided allow viewing non-published pages when token is valid
    const token = (req.query.previewToken as string) || (req.query.t as string) || null;
    let allowed = false;

    if (token) {
      try {
        const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as Record<string, unknown>;
        if (decoded && decoded.type === "preview") {
          allowed = true;
        }
      } catch {
        // invalid token -> ignore and treat as not allowed
        allowed = false;
      }
    }

    // Enforce published-only for anonymous requests without valid preview token
    if (!allowed && result.status !== ("Published" as any)) {
      // Hide non-published pages
      throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
    }

    sendSuccess(res, ResponseMessages.PAGE.PAGE_FETCHED_SUCCESS, result, StatusCodes.OK);
  }

  async getPageById(req: AuthRequest, res: Response): Promise<void> {
    const pageId = req.params.pageId as string;
    const result = await this.pageService.getPageById(pageId);
    sendSuccess(res, ResponseMessages.PAGE.PAGE_FETCHED_SUCCESS, result, StatusCodes.OK);
  }

  async updatePage(req: AuthRequest, res: Response): Promise<void> {
    const pageId = req.params.pageId;
    const result = await this.pageService.updatePage(
      pageId as string,
      req.body as UpdatePageDto,
      req.user!.id,
    );
    sendSuccess(res, ResponseMessages.PAGE.PAGE_UPDATED_SUCCESS, result, StatusCodes.OK);
  }

  async deletePage(req: AuthRequest, res: Response): Promise<void> {
    const pageId = req.params.pageId;
    await this.pageService.deletePage(pageId as string);
    sendSuccess(res, ResponseMessages.PAGE.PAGE_DELETED_SUCCESS, null, StatusCodes.OK);
  }
}
