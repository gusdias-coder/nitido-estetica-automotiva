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
  await page.getByRole("link", { name: "Adicionar ao orçamento" }).last().tap();
  await button("SUV").tap();
  await page.reload({ waitUntil: "networkidle" });
  await button("Continuar").press("Enter");
  await page.getByLabel("Lavagem detalhada").check();
  await page.getByLabel("Higienização").check();
  await button("Continuar").tap();
  await button("Voltar").tap();
  await button("Continuar").tap();
  await expect(page.locator("textarea")).toHaveValue(
    /Capô.*[\s\S]*Azul metálico[\s\S]*480,00/,
  );
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await button("Copiar pedido").tap();
  await expect(page.getByRole("status")).toContainText("manualmente");
});
