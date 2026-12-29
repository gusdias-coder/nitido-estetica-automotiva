import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";
test.use({ launchOptions: { executablePath: process.env.CHROMIUM } });
for (const width of [360, 390, 768, 1440]) {
  test("Contraste e controles em " + width, async ({ page }) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width, height: 900 });
    await page.goto(process.env.TEST_URL || "http://localhost:3000", {
      waitUntil: "networkidle",
    });
    async function check() {
      const results = await new AxeBuilder({ page })
        .withRules(["color-contrast"])
        .analyze();
      expect
        .soft(
          results.violations.flatMap((v) =>
            v.nodes.map((n) => [n.target, n.failureSummary]),
          ),
        )
        .toEqual([]);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
    await check();
    const button = (name: string) =>
      page.getByRole("button", { name, exact: true });
    await button("Próxima foto").click();
    await button("Próxima foto").press("ArrowRight");
    await button("Foto anterior").click();
    await button("Ver a aplicação em vídeo").click();
    await expect
      .poll(() =>
        page
          .locator("video")
          .evaluate((video) => (video as HTMLVideoElement).currentTime),
      )
      .toBeGreaterThan(0);
    await button("Voltar à comparação").click();
    await button("Antes").click();
    await expect(page.getByRole("slider")).toHaveValue("100");
    await button("Depois").click();
    await page.getByRole("slider").press("ArrowRight");
    await expect(page.getByRole("slider")).toHaveValue("1");
    await button("Ampliar pintura").click();
    await expect(button("Ampliar pintura")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await button("Ampliar pintura").click();
    for (const row of await page.locator(".guide button.row").all())
      await row.click();
    for (const item of await page
      .locator("#duvidas summary, .treatments summary")
      .all())
      await item.click();
    await button("6 áreas").click();
    await expect(page.locator("input:checked")).toHaveCount(6);
    await button("Limpar").click();
    for (const piece of await page.locator("path[role=button]").all())
      await piece.press("Enter");
    await page.locator(".settings summary").click();
    for (const finish of ["Preto fosco", "Prata acetinado", "Azul metálico"])
      await button(finish).click();
    await button("Confirmar acabamento").click();
    await check();
    await page.locator("#protecao a.btn").click();
    await expect(button("Continuar")).toBeDisabled();
    for (const chip of await page.locator(".chips button").all())
      await chip.click();
    await page.getByLabel("Modelo (opcional)").fill("Teste");
    await page.getByLabel("Ano (opcional)").fill("2025");
    await check();
    await button("Continuar").click();
    for (const input of await page.locator(".row input").all())
      await input.check();
    await check();
    await button("Remover Polimento").click();
    await button("Continuar").click();
    await page.locator("input[type=date]").fill("2020-01-01");
    await expect(button("Copiar pedido")).toBeDisabled();
    await page.locator("input[type=date]").fill("2099-01-01");
    await page.locator("select").selectOption("Tarde");
    await check();
    await expect(page.locator("textarea[readonly]")).toHaveValue(
      /Teste 2025[\s\S]*Tarde/,
    );
  });
}
