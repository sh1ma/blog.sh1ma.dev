// コードブロックが実際に色分けされることを確かめる。以前はテーマに `settings: []` を
// 足していたため shiki が tokenColors を無視し、全トークンが既定色 1 色になっていた。
import { describe, expect, it } from "vitest"
import { renderMarkdown } from "./render-markdown"

describe("シンタックスハイライト", () => {
  it("キーワード・文字列・コメントがそれぞれ別の色になる", async () => {
    const html = await renderMarkdown(
      '```ts\nconst a: number = 1 // comment\nconsole.log("x")\n```\n',
    )
    const colors = new Set(
      [...html.matchAll(/color:(#[0-9A-Fa-f]{6})/g)].map((m) =>
        m[1].toUpperCase(),
      ),
    )
    expect(colors.size).toBeGreaterThanOrEqual(4)
    expect(colors).toContain("#C678DD") // キーワード (const)
    expect(colors).toContain("#98C379") // 文字列
    expect(colors).toContain("#5C6370") // コメント
  })
})
