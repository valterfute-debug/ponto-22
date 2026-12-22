"""Verifica a compra rápida e o modo interativo com e sem WebGL."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BASE = "http://localhost:8222/ponto-22/"


def check(browser, width, fallback=False):
    page = browser.new_page(viewport={"width": width, "height": 720},
                            has_touch=width < 600, is_mobile=width < 600)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("requestfailed", lambda req: errors.append(req.url))
    page.route(BASE + "**", lambda route: route.fulfill(
        path=ROOT / (route.request.url[len(BASE):] or "index.html")))
    if fallback:
        page.add_init_script("""const get = HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext = function(k,...args){
            return k.includes("webgl") ? null : get.call(this,k,...args)
          }""")
    page.goto(BASE)
    page.get_by_text("Gin Tanqueray", exact=True).first.click()
    page.locator(".food").first.click()
    page.fill("#note", "Pouco gelo")
    if fallback:
        assert page.locator("#bar22 .still").is_visible()
    else:
        assert "Servir" in page.locator("#bar22 button").inner_text()
        page.evaluate("window.oldCanvas = document.querySelector('#bar22 canvas')")
    page.locator(".step button").last.click()
    assert page.input_value("#note") == "Pouco gelo"
    if not fallback:
        assert page.evaluate("oldCanvas === document.querySelector('#bar22 canvas')")
        page.evaluate("""() => {
          const b = document.querySelector('#bar22 button')
          b.click()
          if (b.textContent !== 'Pular') throw Error('Servir')
          b.click()
          if (!b.textContent.includes('Servir')) throw Error('Pular')
          b.click()
        }""")
    page.locator("#bottom .btn").click()
    assert "80,00" in page.locator("#inside").inner_text()
    assert "Pouco gelo" in page.locator("#inside").inner_text()
    assert not errors, errors
    page.close()
    print("OK", width, "alternativa estática" if fallback else "3D")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROME_BIN"),
                                     args=["--enable-unsafe-swiftshader"])
        check(browser, 360, True)
        check(browser, 390)
        check(browser, 1366)
        browser.close()
