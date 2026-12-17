"""Run with Playwright for Python and Chromium installed. Optionally set CHROMIUM."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]


def check(page, width):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(4000)
    page.set_viewport_size({"width": width, "height": 840})
    lab = page.locator("#demo")
    status = lab.locator("[role=status]")

    def click(label):
        lab.get_by_role("button", name=label, exact=True).click()

    def set_value(value):
        lab.locator("input").first.fill(str(value))

    files = sorted(root.glob("reality-*.html"))
    assert len(files) == 13
    for path in files:
        page.goto(path.as_uri())
        key = path.stem[8:]
        assert status.inner_text(), key
        assert page.locator(".rp-word").count(), key
        if key == "bridge":
            click("送达并纠正")
            for axis, expected in [("Z", ["75.0", "75.0"]), ("X", ["93.3", "6.7"])]:
                click(f"沿 {axis} 轴测")
                for angle, rate in zip([60, 300], expected):
                    click(f"输入 {angle}°")
                    assert f"为 {rate}%" in status.inner_text()
            click("扣住消息")
            assert "各占 50%" in status.inner_text()
        elif key == "landscape":
            click("揭开第四次观测")
            set_value(.5)
            assert all(x in status.inner_text() for x in ["16.00", "区间外", "19.00", "37.00"])
            click("隐藏观测")
            click("揭开第四次观测")
            assert "16.00" in status.inner_text()
        elif key == "code":
            cards = lab.locator(".inputs31 button")
            for _ in range(4):
                values = [int(cards.nth(i).inner_text().split("·")[1]) for i in range(3)]
                secret = (2 * values[0] - values[1]) % 11
                for i in range(3):
                    cards.nth(i).click()
                    assert f"得到密码 {secret}。" in status.inner_text()
                    j = (i + 1) % 3
                    cards.nth(j).click()
                    assert "11 种" in status.inner_text()
                    cards.nth(j).click()
                    cards.nth(i).click()
                click("重新发牌")
        elif key == "clock":
            click("按钟读数分组")
            for j, rate in [(0, "100.0"), (2, "50.0"), (4, "0.0")]:
                set_value(j)
                assert f"为 {rate}%" in status.inner_text()
        elif key == "now":
            assert "6.09" in status.inner_text()
            set_value(0)
            assert "0.00" in status.inner_text()
        elif key == "erase":
            assert "2.871" in status.inner_text()
            lab.locator("input").last.fill("100")
            assert "0.000 zJ" in status.inner_text()
        elif key == "selection":
            assert "52.6%" in status.inner_text()
        elif key == "symmetry":
            set_value(-2)
            assert "-1.00 和 1.00" in status.inner_text()
        elif key == "alpha":
            set_value(1.1)
            assert "1.210" in status.inner_text()
        elif key == "dawn":
            assert "1.878" in lab.locator("svg").text_content()
        elif key == "axion":
            set_value(1226)
            assert "峰顶" in status.inner_text()
        elif key == "meet":
            click("最小超对称扩展")
            assert lab.locator("input").is_visible()
        elif key == "order":
            click("换一次抽样")
            assert "100" in lab.locator("label").inner_text()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), key
        click("恢复初始值")
        if key == "bridge":
            assert lab.get_by_role("button", name="沿 Z 轴测", exact=True).get_attribute("aria-pressed") == "true"
        if key == "landscape":
            assert "首次预言" not in status.inner_text()
        assert not errors, (key, errors)
    print(width, len(files), "chapters passed")


if __name__ == "__main__":
    with sync_playwright() as w:
        browser = w.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        for viewport in [360, 1366]:
            check(browser.new_page(), viewport)
        browser.close()
