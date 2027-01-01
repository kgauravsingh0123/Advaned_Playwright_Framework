import type { Locator, Page } from "@playwright/test";
import logger from "@utils/Logger";

export const DEFAULT_ACTION_TIMEOUT = 35_000;

export type Flex = string | Locator;

export class UtilElementLocator {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private toLocator(target: Flex): Locator {
    return typeof target === "string" ? this.page.locator(target) : target;
  }

  private async withLogging<T>(
    action: string,
    target: Flex,
    operation: () => Promise<T>,
  ): Promise<T> {
    const targetDescription =
      typeof target === "string" ? target : target.toString();

    try {
      const result = await operation();
      logger.debug("Element action completed", {
        action,
        target: targetDescription,
      });
      return result;
    } catch (error) {
      logger.error("Element action failed", {
        action,
        target: targetDescription,
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      });
      throw error;
    }
  }

  async click(
    target: Flex,
    timeout: number = DEFAULT_ACTION_TIMEOUT,
  ): Promise<void> {
    const locator = this.toLocator(target);
    return this.withLogging("click", target, () => locator.click({ timeout }));
  }

  async doubleClick(
    target: Flex,
    timeout: number = DEFAULT_ACTION_TIMEOUT,
  ): Promise<void> {
    const locator = this.toLocator(target);
    return this.withLogging("double-click", target, () =>
      locator.dblclick({ timeout }),
    );
  }

  async rightClick(
    target: Flex,
    timeout: number = DEFAULT_ACTION_TIMEOUT,
  ): Promise<void> {
    const locator = this.toLocator(target);
    return this.withLogging("right-click", target, () =>
      locator.click({ button: "right", timeout }),
    );
  }

  async hover(
    target: Flex,
    timeout: number = DEFAULT_ACTION_TIMEOUT,
  ): Promise<void> {
    const locator = this.toLocator(target);
    return this.withLogging("hover", target, () => locator.hover({ timeout }));
  }

  async fill(
    target: Flex,
    value: string,
    timeout: number = DEFAULT_ACTION_TIMEOUT,
  ): Promise<void> {
    const locator = this.toLocator(target);
    return this.withLogging("fill", target, () =>
      locator.fill(value, { timeout }),
    );
  }

  async type(
    target: Flex,
    value: string,
    timeout: number = DEFAULT_ACTION_TIMEOUT,
  ): Promise<void> {
    const locator = this.toLocator(target);
    return this.withLogging("type", target, () =>
      locator.pressSequentially(value, { timeout }),
    );
  }

  async clear(
    target: Flex,
    timeout: number = DEFAULT_ACTION_TIMEOUT,
  ): Promise<void> {
    const locator = this.toLocator(target);
    return this.withLogging("clear", target, () => locator.clear({ timeout }));
  }

  async pressSequentially(
    target: Flex,
    value: string,
    timeout: number = DEFAULT_ACTION_TIMEOUT,
  ): Promise<void> {
    const locator = this.toLocator(target);
    return this.withLogging("press sequentially", target, () =>
      locator.pressSequentially(value, { timeout }),
    );
  }

  async getText(target: Flex): Promise<string> {
    const locator = this.toLocator(target);
    return this.withLogging("read text", target, async () => {
      const text = (await locator.textContent()) ?? "";
      return text.trim();
    });
  }

  async getInnerText(target: Flex): Promise<string> {
    const locator = this.toLocator(target);
    return this.withLogging("read inner text", target, async () =>
      (await locator.innerText()).trim(),
    );
  }

  async isVisible(target: Flex): Promise<boolean> {
    const locator = this.toLocator(target);
    return this.withLogging("check visibility", target, () =>
      locator.isVisible(),
    );
  }

  async isEnabled(target: Flex): Promise<boolean> {
    const locator = this.toLocator(target);
    return this.withLogging("check enabled state", target, () =>
      locator.isEnabled(),
    );
  }

  async isChecked(target: Flex): Promise<boolean> {
    const locator = this.toLocator(target);
    return this.withLogging("check checked state", target, () =>
      locator.isChecked(),
    );
  }
}