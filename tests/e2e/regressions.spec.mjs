import assert from "node:assert/strict";
import { expect, test as playwrightTest } from "@playwright/test";
import { base, demoButton, withPage } from "./support.mjs";

const widths = [320, 390, 639, 640, 767, 768, 820, 1023, 1024, 1280, 1440];
const privacy = "/aviso-de-privacidad";

function test(name, check) {
  playwrightTest(name, ({ browser }, testInfo) =>
    check((options, run) => withPage(browser, options, run, testInfo), testInfo)
  );
}

async function load(page, path) {
  const response = await page.goto(base + path);
  assert.equal(response.status(), 200);
  if (path === "/") await page.locator("#booking-service").waitFor();
}

test("El botón demo queda separado de todos los controles del footer en cada ancho", async (checkPage) => {
  await checkPage({}, async (page) => {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of ["/", privacy]) {
        await load(page, path);
        for (const position of [0, 350, "end"]) {
          const result = await page.evaluate(async ({demoButton, position}) => {
            const footer = document.querySelector("footer");
            const floating = document.querySelector('a[aria-label="' + demoButton + '"]');
            const top = footer.getBoundingClientRect().top + scrollY;
            window.scrollTo({
              top: position === "end" ? document.documentElement.scrollHeight : top - innerHeight + position,
              behavior: "instant",
            });
            await new Promise((resolve) => requestAnimationFrame(resolve));
            const footerTop = footer.getBoundingClientRect().top;
            return { footerTop, floatingBottom: floating.getBoundingClientRect().bottom };
          }, { demoButton, position });
          assert.ok(result.floatingBottom <= result.footerTop, JSON.stringify({ width, path, position, ...result }));
        }

        const link = page.locator("footer").getByRole("link", { name: "Aviso de privacidad" });
        await link.click();
        await page.waitForURL(base + privacy);
        await link.focus();
        await page.keyboard.press("Enter");
        await page.waitForURL(base + privacy);
      }
    }
  });
});

test("El botón demo cede su posición cuando el catálogo o el formulario pasan por debajo", async (checkPage) => {
  await checkPage({}, async (page) => {
    await load(page, "/");
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const collisions = await page.evaluate(async (label) => {
        const floating = document.querySelector('a[aria-label="' + label + '"]');
        const controls = [...document.querySelectorAll("main :is(a[href], button, input, select, textarea)")]
          .filter((control) => control.getClientRects().length);
        const covered = [];

        for (const control of controls) {
          const initial = control.getBoundingClientRect();
          scrollTo({ top: scrollY + initial.top + initial.height / 2 - (innerHeight - 50), behavior: "instant" });
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          const box = control.getBoundingClientRect();
          const button = floating.getBoundingClientRect();
          if (getComputedStyle(floating).visibility === "visible" &&
            Math.min(box.right, button.right) > Math.max(box.left, button.left) &&
            Math.min(box.bottom, button.bottom) > Math.max(box.top, button.top)) {
            covered.push(control.getAttribute("aria-label") || control.id || control.textContent.trim());
          }
        }
        return covered;
      }, demoButton);
      assert.deepEqual(collisions, [], `Controles cubiertos a ${width}px`);
    }
  });
});

test("El menú animado mueve el foco a cada encabezado, también desde privacidad", async (checkPage) => {
  await checkPage({ viewport: { width: 390, height: 844 }, reducedMotion: "no-preference" }, async (page) => {
    await load(page, privacy);
    const targets = [
      ["Servicios", "servicios"], ["Nosotros", "nosotros"], ["Galería", "galeria"],
      ["Contacto", "contacto"], ["Inicio", "inicio"], ["Reservar cita", "contacto"],
    ];

    for (const [name, id] of targets) {
      const trigger = page.getByRole("button", { name: "Abrir menú" });
      await trigger.focus();
      await page.keyboard.press("Enter");
      const nav = page.getByRole("navigation", { name: "Navegación móvil" });
      await nav.getByRole("link", { name, exact: true }).focus();
      await page.keyboard.press("Enter");
      await page.waitForURL(base + "/#" + id);
      await nav.waitFor({ state: "hidden" });
      await page.waitForFunction((sectionId) => {
        const heading = document.getElementById(sectionId)?.querySelector("h1, h2");
        return document.activeElement === heading && heading.tabIndex === -1;
      }, id);
    }
  });
});

test("El mínimo y la validación usan la fecha del estudio en tres zonas de navegador", async (checkPage) => {
  for (const timezoneId of ["America/Mexico_City", "Asia/Tokyo", "Pacific/Honolulu"]) {
    await checkPage({ timezoneId }, async (page) => {
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.clock.setFixedTime(new Date("2026-12-15T05:59:59Z"));
      await load(page, "/");
      const field = page.locator("#booking-date");
      await page.waitForFunction(() => document.querySelector("#booking-date")?.min === "2026-12-14");
      await page.locator("#booking-name").fill("Ana QA");
      await page.locator("#booking-service").selectOption("spa-manicure");
      await field.fill("2026-12-14");
      await page.getByRole("button", { name: "Preparar solicitud" }).click();
      await page.getByRole("heading", { name: "Solicitud preparada" }).waitFor();
      await page.clock.setFixedTime(new Date("2026-12-15T06:00:00Z"));
      await page.evaluate(() => window.dispatchEvent(new Event("focus")));
      await page.waitForFunction(() => document.querySelector("#booking-date")?.min === "2026-12-15");
      await page.getByRole("button", { name: "Preparar solicitud" }).click();
      assert.match(await page.locator("#booking-date-error").innerText(), /anterior a hoy/);
      assert.deepEqual(errors, []);
    });
  }
});

test("Ambas páginas demo publican noindex desde el servidor y conservan los canales internos", async (checkPage) => {
  await checkPage({}, async (page) => {
    for (const path of ["/", privacy]) {
      const response = await page.request.get(base + path);
      assert.equal(response.status(), 200);
      assert.match(await response.text(), /<meta name="robots" content="noindex, follow"\/?>/);
      await load(page, path);
      assert.equal(await page.locator('a[href^="http"],a[href^="tel:"],a[href^="mailto:"],a[href^="whatsapp:"]').count(), 0);
      assert.equal(await page.getByRole("link", { name: demoButton }).getAttribute("href"), "/#contacto");
    }
  });
});

test("Las ocho reservas del catálogo conservan el texto visible en su nombre accesible", async (checkPage) => {
  await checkPage({}, async (page) => {
    await load(page, "/");
    const cards = page.locator("#servicios article");
    assert.equal(await cards.count(), 8);
    for (const card of await cards.all()) {
      const name = await card.locator("h3").innerText();
      const link = card.getByRole("link", { name: "Reservar servicio: " + name, exact: true });
      assert.equal(await link.innerText(), "RESERVAR SERVICIO");
    }
  });
});

test("Las seis miniaturas incluyen la categoría y el título visibles y anuncian la ampliación", async (checkPage) => {
  await checkPage({}, async (page) => {
    await load(page, "/");
    const thumbnails = page.locator('#galeria button[aria-haspopup="dialog"]');
    await expect(thumbnails).toHaveCount(6);
    for (const thumbnail of await thumbnails.all()) {
      const category = thumbnail.locator("span").last();
      const title = thumbnail.locator("p");
      await expect(category).toBeVisible();
      await expect(title).toBeVisible();
      const name = `${await category.textContent()} ${await title.textContent()}. Ampliar imagen`;
      await expect(thumbnail).toHaveAccessibleName(name);
      assert.ok(name.startsWith((await thumbnail.textContent()).trim().replace(/\s+/g, " ")));
    }
    await thumbnails.first().press("Enter");
    await expect(page.getByRole("dialog", { name: "Galería Lumé" })).toBeVisible();
  });
});

test("WhatsApp muestra y anuncia el modo demo y el propósito del enlace", async (checkPage) => {
  await checkPage({}, async (page) => {
    await load(page, "/");
    const action = page.getByRole("link", { name: demoButton, exact: true });
    await expect(action).toHaveText("WhatsApp · Demo");
    await expect(action).toHaveAttribute("href", "/#contacto");
    await page.setViewportSize({ width: 390, height: 900 });
    await expect(action).toBeVisible();
    await expect(action.getByText("WhatsApp · Demo")).toBeHidden();
    await action.press("Enter");
    await page.waitForURL(base + "/#contacto");
  });
});

test("El botón flotante detecta el nuevo contenido tras volver de privacidad", async (checkPage) => {
  await checkPage({ viewport: { width: 390, height: 900 } }, async (page) => {
    await load(page, privacy);
    await page.locator("header").getByRole("link", { name: "Lumé Beauty Studio - Inicio" }).click();
    await page.waitForURL(base + "/#inicio");
    await expect(page.locator("#booking-service")).toBeVisible();
    const card = page.getByRole("link", { name: "Reservar servicio: Manicure Spa" });
    await card.evaluate((link) => {
      const box = link.getBoundingClientRect();
      scrollTo({ top: scrollY + box.top + box.height / 2 - (innerHeight - 50), behavior: "instant" });
    });
    await expect.poll(() => card.evaluate((link, name) => {
      const action = document.querySelector(`a[aria-label="${name}"]`);
      const a = link.getBoundingClientRect();
      const b = action.getBoundingClientRect();
      return getComputedStyle(action).visibility === "visible" &&
        Math.min(a.right, b.right) > Math.max(a.left, b.left) &&
        Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top);
    }, demoButton)).toBe(false);
  });
});

test("Todos los enlaces publicados funcionan con clic y Enter en móvil y escritorio", async (checkPage, testInfo) => {
  playwrightTest.setTimeout(180_000);
  let linksChecked = 0;
  for (const width of [390, 1440]) {
    await checkPage({ viewport: { width, height: 900 } }, async (page) => {
      const mobile = width < 1024;
      for (const path of ["/", privacy]) {
        await load(page, path);
        if (mobile) await page.getByRole("button", { name: "Abrir menú" }).click();
        const links = await page.locator("a").evaluateAll((anchors) =>
          anchors.flatMap((anchor, index) => anchor.getClientRects().length ? [{
            index,
            href: anchor.href,
            mobileMenu: !!anchor.closest("#mobile-navigation"),
            menuLinksBefore: anchors.slice(0, index).filter((other) => other.closest("#mobile-navigation")).length,
          }] : [])
        );
        linksChecked += links.length;

        for (const link of links) {
          for (const action of ["click", "keyboard"]) {
            await load(page, path);
            if (link.mobileMenu) await page.getByRole("button", { name: "Abrir menú" }).click();
            const locator = page.locator("a").nth(link.index - (mobile && !link.mobileMenu ? link.menuLinksBefore : 0));
            assert.equal(await locator.evaluate((anchor) => anchor.href), link.href, JSON.stringify(link));
            if (page.url() === link.href) {
              // A self-link must clear this fragment before its destination can match.
              await page.evaluate(() => history.replaceState(history.state, "", "#qa-link-origin"));
            }
            if (action === "click") await locator.click({ timeout: 5000 });
            else {
              await locator.focus();
              assert.ok(await locator.evaluate((anchor) => anchor === document.activeElement));
              await page.keyboard.press("Enter");
            }
            await page.waitForURL(link.href, { timeout: 5000 });
            const hash = new URL(link.href).hash;
            if (hash) await page.locator(hash).waitFor({ state: "attached" });
          }
        }
      }
    });
  }
  assert.equal(linksChecked, 90);
  testInfo.annotations.push({ type: "links", description: `${linksChecked} links, ${linksChecked * 2} activations` });
});
