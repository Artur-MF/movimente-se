import { expect, test } from "@playwright/test";

const pages = [
  { url: "/", heading: "Movimento que aproxima, cuida e transforma", legacy: "/index.html" },
  { url: "/atividades/", heading: "Um projeto, muitos caminhos para se movimentar", legacy: "/atividades.html" },
  { url: "/sobre/", heading: "Uma rede de cuidado, aprendizagem e transformação social", legacy: "/sobre.html" },
  { url: "/equipe/", heading: "Pessoas que transformam conhecimento em cuidado", legacy: "/equipe.html" },
  { url: "/login/", heading: "Acesso restrito", legacy: "/login.html" },
];

for (const { url, heading, legacy } of pages) {
  test(`carrega ${url} e preserva ${legacy}`, async ({ page, request }) => {
    const redirect = await request.get(legacy, { maxRedirects: 0 });
    expect([301, 308]).toContain(redirect.status());
    expect(new URL(redirect.headers().location, redirect.url()).pathname).toBe(url);

    const scriptErrors: string[] = [];
    const failedAssets: string[] = [];
    page.on("pageerror", (error) => scriptErrors.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400 && /\/(assets|_next)\//.test(new URL(response.url()).pathname)) {
        failedAssets.push(response.url());
      }
    });

    const response = await page.goto(url);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    expect(await page.locator("html").evaluate((html) => html.scrollWidth <= window.innerWidth)).toBe(true);
    const hero = page.locator(".hero__media, .page-hero__media");
    if (await hero.count()) {
      await expect.poll(() => hero.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    }
    expect(failedAssets).toEqual([]);
    expect(scriptErrors).toEqual([]);
  });
}

test("mantém os destaques, a âncora antiga e a inscrição", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#atividades-destaque .activity-card")).toHaveCount(3);
  const card = page.locator("#atividades-destaque .activity-card").filter({ hasText: "Passos de Resiliência" });
  await card.getByRole("link", { name: "Ver atividade" }).click();
  await expect(page).toHaveURL(/\/atividades\/#passos$/);
  await expect(page.locator("#passos")).toBeInViewport();

  await page.goto("/atividades.html#idosos");
  await expect(page).toHaveURL(/\/atividades\/#idosos$/);
  await expect(page.locator("#idosos")).toBeInViewport();
  await expect(page.locator(".activity-card")).toHaveCount(10);
  await expect(page.locator("#passos").getByRole("link", { name: "Consultar inscrições" }))
    .toHaveAttribute("href", "https://linktr.ee/MOVIMENTESEIF");
});

test("mantém o tema ao navegar e após recarregar", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Ativar tema escuro" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("link", { name: "Ver todas as atividades" }).click();
  await expect(page).toHaveURL(/\/atividades\/$/);
  await expect(page.getByRole("button", { name: "Ativar tema claro" })).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#0B1512");
});

test("permite navegar no menu do celular com toque e teclado", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "desktop");
  await page.goto("/");
  const open = page.getByRole("button", { name: "Abrir menu" });
  await open.click();
  const nav = page.getByRole("navigation", { name: "Navegação principal" });
  const close = page.getByRole("button", { name: "Fechar menu" });
  await expect(nav.getByRole("link", { name: "Início" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: "Início" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await expect(nav).toBeHidden();

  await open.click();
  await nav.getByRole("link", { name: "Equipe" }).click();
  await expect(page).toHaveURL(/\/equipe\/$/);
  await expect(open).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("main")).not.toHaveAttribute("inert", "");
  await page.getByRole("tab", { name: "Bolsistas 7" }).click();
  await expect(page.getByRole("tabpanel", { name: "Bolsistas 7" }).locator(".person-card")).toHaveCount(7);
});

test("mantém o menu navegável na horizontal e acessa o rodapé", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.setViewportSize({ width: 740, height: 360 });
  await page.goto("/");
  const open = page.getByRole("button", { name: "Abrir menu" });
  await open.click();
  const nav = page.getByRole("navigation", { name: "Navegação principal" });
  const support = nav.getByRole("link", { name: "Ser apoiador" });
  await support.scrollIntoViewIfNeeded();
  await expect(support).toBeInViewport();
  await nav.getByRole("link", { name: "Contato", exact: true }).click();
  await expect(page.locator("#contato")).toBeFocused();
  await expect(page).toHaveURL(/#contato$/);
  await expect(open).toHaveAttribute("aria-expanded", "false");
});

test("permite percorrer as abas da equipe e mantém as fotos acessíveis", async ({ page }) => {
  await page.goto("/equipe/");
  await expect(page.getByText("21 pessoas")).toBeVisible();
  const coordination = page.getByRole("tab", { name: "Coordenação 4" });
  const volunteers = page.getByRole("tab", { name: "Voluntários 5" });
  await coordination.click();
  await expect(coordination).toHaveAttribute("aria-selected", "true");
  await coordination.press("End");
  await expect(volunteers).toBeFocused();
  await expect(volunteers).toHaveAttribute("aria-selected", "true");
  const panel = page.getByRole("tabpanel", { name: "Voluntários 5" });
  await expect(panel.locator(".person-card")).toHaveCount(5);
  const firstPhoto = panel.locator("img").first();
  await firstPhoto.scrollIntoViewIfNeeded();
  await expect.poll(() => firstPhoto.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await volunteers.press("ArrowRight");
  await expect(coordination).toBeFocused();
});

test("abre e fecha o contato com foco e bloqueio do fundo", async ({ page }) => {
  await page.goto("/atividades/");
  const trigger = page.getByRole("link", { name: "Tirar uma dúvida" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Quer tirar uma dúvida?" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Fechar janela" })).toBeFocused();
  await expect(page.locator("body")).toHaveClass(/dialog-open/);
  await expect(dialog.getByRole("link", { name: "Abrir Instagram" }))
    .toHaveAttribute("href", "https://www.instagram.com/movimentese_if/");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await dialog.getByRole("button", { name: "Agora não" }).click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("só solicita o vídeo ao acionar e oferece nova tentativa", async ({ page }) => {
  let videoRequests = 0;
  await page.route("**/assets/videos/movimente-se.mp4", async (route) => {
    videoRequests++;
    await route.abort();
  });
  await page.goto("/");
  const play = page.getByRole("button", { name: /Assistir ao vídeo de apresentação/ });
  await play.scrollIntoViewIfNeeded();
  await expect(page.locator("video")).not.toHaveAttribute("src", /.+/);
  expect(videoRequests).toBe(0);
  await play.click();
  await expect(page.getByRole("status")).toContainText("Tente novamente");
  await expect(play).toBeFocused();
  expect(videoRequests).toBeGreaterThan(0);
  await expect(play).toBeEnabled();
  const failedRequests = videoRequests;
  await play.click();
  await expect.poll(() => videoRequests).toBeGreaterThan(failedRequests);
  await expect(page.getByRole("status")).toContainText("Tente novamente");
});

test("mantém a tela restrita fora da indexação e preserva o formulário", async ({ page }) => {
  await page.goto("/login/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex.*nofollow/);
  await expect(page.locator("form")).toHaveAttribute("method", "post");
  await expect(page.locator("form")).toHaveAttribute("action", "/login");
  await expect(page.getByLabel("CPF")).toHaveAttribute("inputmode", "numeric");
  await expect(page.getByLabel("E-mail institucional")).toHaveAttribute("type", "email");
});

test("respeita movimento reduzido e informa um endereço inexistente", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.locator("html").evaluate((html) => getComputedStyle(html).scrollBehavior)).toBe("auto");
  await expect(page.locator(".reveal-ready")).toHaveCount(0);
  const response = await page.goto("/pagina-inexistente/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Ir para o início" })).toHaveAttribute("href", "/");
});
