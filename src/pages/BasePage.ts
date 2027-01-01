import type { Page } from "@playwright/test";
import { UtilElementLocator } from "@utils/UtilElementLocator";
import logger from "@utils/Logger";

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly el: UtilElementLocator;

  protected constructor(page: Page, private readonly scope: string) {
    this.page = page;
    this.el = new UtilElementLocator(page);
    logger.debug("Initialized page object", { page: scope });
  }

  protected async goto(relativePath: string): Promise<void> {
    try {
      await this.page.goto(relativePath, {
            waitUntil: "domcontentloaded",
            timeout: 60000
        });
      await this.page.waitForLoadState("domcontentloaded");
      logger.info("Page navigation completed", { page: this.scope });
    } catch (error) {
      logger.error("Page navigation failed", {
        page: this.scope,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      });
      throw error;
    }
  }
}