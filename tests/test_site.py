"""Fluxos de compra demonstrativos em contextos isolados do Chromium."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

SITE = os.getenv("SITE_URL", (Path(__file__).resolve().parents[1] / "index.html").as_uri())


def check(browser, width):
    mobile = width < 700
    page = browser.new_page(viewport={"width": width, "height": 854},
                            is_mobile=mobile, has_touch=mobile, locale="pt-BR")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.set_default_timeout(12000)
    if width == 320:
        page.add_init_script("""const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function(type,...args) {
          return type.includes('webgl') ? null : original.call(this,type,...args)
        }""")
    page.goto(SITE, timeout=60000)
    page.evaluate("document.fonts.ready")
    page.evaluate("Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))")
    assert page.evaluate("document.body.scrollWidth") == width
    page.click(".controls button:last-child")
    page.wait_for_function("document.querySelector('#pick').textContent.includes('Marguerita')")
    page.click("#build")
    assert page.input_value("#a") == "3"
    model = page.locator("#oven canvas").get_attribute("class")
    if width == 320:
        assert "flat" in model
    page.get_by_text("Broto", exact=True).click()
    assert page.get_by_text("2 sabores", exact=True).is_disabled()
    page.get_by_text("Grande", exact=True).click()
    page.get_by_text("2 sabores", exact=True).click()
    page.select_option("#half", "32")
    assert "Morango" in page.inner_text(".caption22")
    page.click("#rotate22")
    page.fill("#note", "Teste de edição")
    advance = page.locator("#bottom .btn")
    advance.click()
    assert all(name in page.inner_text("#inside") for name in ("Marguerita", "Morango"))
    page.get_by_text("Editar", exact=True).click()
    assert page.input_value("#note") == "Teste de edição"
    advance.click()
    advance.click()
    if mobile:
        page.get_by_text("Retirada", exact=True).click()
    else:
        for key, value in [("street", "Rua Teste"), ("num", "22"), ("area", "Centro")]:
            page.fill(f"[name={key}]", value)
    page.fill("[name=customer]", "Teste local")
    page.fill("[name=phone]", "19999999999")
    advance.click()
    advance.click()
    page.wait_for_selector("#copyPix")
    assert page.evaluate("document.querySelector('.pix img').decode().then(()=>true)")
    advance.click()
    page.wait_for_selector("#advance")
    stage = page.inner_text("#stage")
    page.click("#advance")
    assert page.inner_text("#stage") != stage
    assert not errors, errors
    print(width, model, "OK", flush=True)
    page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROME_BIN"),
                                     args=["--enable-unsafe-swiftshader"])
        for width in (390, 1366, 320, 768):
            check(browser, width)
        browser.close()
