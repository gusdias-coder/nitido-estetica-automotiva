import { test, expect } from "@playwright/test";
test.use({
  launchOptions: {
    executablePath: process.env.CHROMIUM,
    args: ["--disable-webgl"],
  },
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  reducedMotion: "reduce",
});
test("Pedido por toque e teclado sem WebGL", async ({ page }) => {
  await page.goto(process.env.TEST_URL || "http://localhost:3000", {
    waitUntil: "networkidle",
  });
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await button("Menu").tap();
  await page.keyboard.press("Escape");
  await expect(button("Menu")).toBeFocused();
  await button("Capô").tap();
  await button("Ver foto original").tap();
  await expect(button("Capô")).toHaveCount(0);
  await button("Ver foto original").tap();
  await expect(button("Capô")).toHaveAttribute("aria-pressed", "true");
  await button("Frontal").tap();
  await button("Frontal").tap();
  await expect(page.locator("input:checked")).toHaveCount(4);
  await button("Proteger Capô").press("Space");
  await expect(
    page.getByRole("checkbox", { name: "Capô", exact: true }),
  ).not.toBeChecked();
  await page.getByRole("checkbox", { name: "Capô", exact: true }).check();
  await page.getByText("Testar envelopamento").tap();
  await button("Azul metálico").tap();
  await expect(page.locator("main")).not.toContainText("Incluído no pedido");
  await button("Confirmar acabamento").tap();
  await page.locator("#protecao a.btn").tap();
  await button("SUV").tap();
  await page.reload({ waitUntil: "networkidle" });
  await button("Continuar").press("Enter");
  await page.getByLabel("Lavagem detalhada").check();
  await page.getByLabel("Higienização").check();
  await button("Continuar").tap();
  await button("Voltar").tap();
  await button("Continuar").tap();
  await expect(page.locator("textarea[readonly]")).toHaveValue(
    /Capô.*[\s\S]*Azul metálico[\s\S]*480,00/,
  );
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await button("Copiar pedido").tap();
  await expect(page.getByRole("status")).toContainText("manualmente");
});
test("Ano válido e rascunho completo", async ({ page }) => {
  await page.goto(process.env.TEST_URL || "http://localhost:3000", {
    waitUntil: "networkidle",
  });
  await page.locator(".headerAction").click();
  await page.getByText("SUV", { exact: true }).click();
  await page.getByLabel("Modelo (opcional)").fill("Tiguan");
  const year = page.getByLabel("Ano (opcional)");
  await year.fill("9999");
  const next = page.getByText("Continuar", { exact: true });
  await expect(next).toBeDisabled();
  await year.fill("2021");
  await page.getByLabel("Estado do carro").fill("Risco no capô");
  await next.click();
  await page.getByLabel("Lavagem detalhada").check();
  await next.click();
  await page.locator("input[type=date]").fill("2099-01-03");
  await page.locator("select").selectOption("Tarde");
  await page.locator("input[type=file]").setInputFiles("public/images/automotive/coupe.webp");
  await expect(page.getByText("Compartilhar pedido com fotos")).toBeVisible();
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.locator("textarea[readonly]")).toHaveValue(
    /Tiguan 2021[\s\S]*Risco no capô[\s\S]*03\/01\/2099[\s\S]*Tarde/,
  );
});
