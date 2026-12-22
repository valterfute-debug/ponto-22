"""Conferência de preços, escolhas e favoritos no catálogo de dezembro de 2026."""
from test_site import SITE, sync_playwright, os

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME_BIN"),
                                 args=["--enable-unsafe-swiftshader"])
    for width in [390, 1366]:
        page = browser.new_page(viewport={"width": width, "height": 870}, reduced_motion="reduce")
        page.set_default_timeout(7000)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(SITE, timeout=60000)
        assert page.evaluate("items.length") == 65
        assert page.evaluate("items.filter(x=>x.pizza&&x.b).length") == 34
        assert page.evaluate("items.filter(x=>x.pizza&&x.g).length") == 34
        page.click("#custom22")
        assert page.is_disabled("#bottom .btn")
        for i in [0, 1, 2, 3, 3]:
            page.click(f'[data-part="{i}"]')
        assert page.is_disabled('[data-part="5"]')
        page.click("#undo22")
        page.click("#bottom .btn")
        assert "80,00" in page.inner_text("#bottom")
        assert "Bacon" in page.inner_text("#inside")
        page.click("#close")
        page.fill("#search", "carne seca")
        page.click("[data-star]")
        page.fill("#search", "")
        page.get_by_text("Favoritos", exact=True).click()
        assert page.locator(".food").count() == 1
        page.click(".food")
        page.click(".options22 summary")
        page.locator(".options22 input").first.check()
        assert "101,30" in page.inner_text("#bottom")
        page.get_by_text("2 sabores", exact=True).click()
        assert "98,80" in page.inner_text("#bottom")
        page.click("#close")
        page.get_by_text("Gin Tanqueray", exact=True).click()
        assert page.locator(".food").count() == 3
        page.locator(".food").first.click()
        assert "40,00" in page.inner_text("#bottom")
        assert not errors, errors
        print(width, "OK", flush=True)
        page.close()
    browser.close()
