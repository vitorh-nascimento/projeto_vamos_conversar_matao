import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { TELAS, abrirNavegador, subirSite } from "./apoio.mjs";

let site, navegador;
before(async () => {
  site = await subirSite({ porta: 5221 });
  navegador = await abrirNavegador();
});
after(async () => {
  await navegador?.close();
  await site?.parar();
});

for (const tela of TELAS) {
  test(`página inicial, imagem e modal em ${tela.width} px`, async () => {
    const pagina = await navegador.newPage({ viewport: tela });
    const erros = [];
    pagina.on("pageerror", (e) => erros.push(e.message));
    // O site ainda não tem favicon; só esse 404 é tolerado.
    pagina.on("console", (m) => {
      if (m.type() === "error" && !m.location().url.endsWith("/favicon.ico")) erros.push(m.text());
    });

    const imagem = pagina.waitForResponse((r) => r.url().includes("mockup-reference.jpg"));
    await pagina.goto(site.url);
    assert.equal((await imagem).status(), 200);

    const largura = await pagina.evaluate(() => document.documentElement.scrollWidth);
    assert.ok(largura <= tela.width, `rolagem horizontal: ${largura}px`);

    await pagina.getByRole("button", { name: "Grupo do WhatsApp" }).click();
    const modal = pagina.getByRole("dialog");
    await modal.getByRole("button", { name: "Sugerir Pauta" }).click();
    await modal.getByPlaceholder(/Descreva a situação/).fill("texto de teste");
    await pagina.keyboard.press("Escape");
    assert.equal(await modal.count(), 0);

    assert.deepEqual(erros, []);
    await pagina.close();
  });
}
