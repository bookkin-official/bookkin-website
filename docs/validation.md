# Downloads, photography and interaction updates — 18 December 2026

- Node 24.24.0 ran `npm run verify` for the production and GitHub Pages project paths. Both passed all 12 tests and 34 Astro file checks with zero errors, warnings or hints. Each generated 25 pages and passed checks for 153 linked assets, including the two store icons, both full badges and both QR codes. The local preview uses the production base path.
- The [App Store](https://apps.apple.com/app/id6826182086) and [Google Play](https://play.google.com/store/apps/details?id=app.bookkin.bookkin) listings were checked. A browser test intercepted navigation from all four links on the English homepage. The two URLs were also decoded from screenshots of the rendered QR codes in English, Traditional Chinese and Simplified Chinese.
- Hover tests in both themes checked the OnePile colour `#189ca7`, stationary icons, all three phone frames, the getting-started illustrations and the screen proportions. Button text `#071b22` has a 5.34∶1 contrast ratio against the hover fill. The three opening headlines have no location labels and the chapter labels have no decorative rule.
- Chromium, Firefox and WebKit passed navigation, chapter keys, screen previews, mobile menus and reduced-motion checks. Tests covered direct links with and without delayed script loading. They caught a Firefox positioning issue when the gallery gained height during startup. After the correction, 24 initial link checks across the three engines landed at their intended offsets.
- Chrome tested fast swipes followed by menu taps, vertical and diagonal scrolling and pinch zoom. The combined site passed responsive checks in all three locales, including 180% text at 320 CSS pixels, and 22 axe-core page and control checks. The two icons share a row in the opening story and the full download badges fit side by side on a 320 × 568 portrait display and a 568 × 320 landscape display.
- The portrait AVIF of the opening image takes 78,268 bytes at full resolution. The WebP fallback takes 125,980 bytes. The local mobile Lighthouse run measured a 2.3 second Largest Contentful Paint and scored 98 for performance and 100 each for accessibility, best practices and SEO. These are simulated measurements without the production-only chat script.
- These are local browser and build checks. App installations, physical device behaviour and live chat delivery were not tested. No deployment was made.

# A reader’s day — 18 December 2026

- `npm run verify` passed on Node 24 with 34 checked files, zero Astro diagnostics and all 12 Node tests passing. Both `https://web.bookkin.net/` and the GitHub Pages project path `https://bookkin-official.github.io/bookkin-website/` built 25 pages and passed verification of 157 linked local files. Verification includes the partner links and captions, scene and chapter counts, app links, document content, alternate languages, sharing image sizes, sitemap and decoded Play QR. The final local build uses the production configuration.
- Chrome, Firefox and WebKit passed the animated story controls, native scrolling, chapter keys, direct links into the third chapter, dialog navigation and focus return, mobile menu and language selection, and reduced-motion checks. The mirror build also passed browser checks of all three editions, including locally served logos, previews and links between the homepage and support.
- Chrome layout checks covered the home page and all five document types in each language at 320, 390, 768, 1280 and 1920 CSS pixels, with 180% text at 320 px and both colour schemes in the set. No horizontal overflow was found. Visual checks also covered 1024 and 1440 px. Tests covered swipe navigation, keyboard controls and a mid-session reduced-motion change. With JavaScript disabled, the opening photo, all chapters and the original screenshot links remained available. The English fallback, device locale redirect, manual language selection, theme persistence and query and section preservation were exercised.
- An axe-core scan across 22 page and control states found no violations after the header contrast change. Simulated mobile and desktop Lighthouse runs on the local English homepage each scored 100 for performance, accessibility, best practices and SEO. These measurements exclude the production-only chat widget.
- The provider returned HTTP 404 when a local preview used to request chat configuration. The widget now checks the browser origin before loading. Offline browser fixtures for all three engines verified one asynchronous chat request on the production origin and none on localhost or an alternate origin. The fixture used an inert test script. Live chat delivery, production performance, physical devices and Play installation remain unverified. No deployment was made.

# Policy and support pages — 24 November 2026

- Added Privacy policy, Terms of use, Community & child safety, Help & support and Delete your Bookkin account in English, Traditional Chinese and Simplified Chinese at `/privacy/`, `/terms/`, `/community/`, `/support/` and `/delete-account/`, each with a language-neutral copy at the root. Pages share section anchors, a contents list and related links. The footer now links to all five. The unused `PRIVACY_URL` and `TERMS_URL` settings were removed.
- English and Traditional Chinese text was compared paragraph by paragraph against the previous pages on the app origin: 54 paragraphs and every heading, with no differences. The Simplified paragraphs that already existed are unchanged. The other Simplified paragraphs were written from the Traditional edition and have not been reviewed by the owner.
- `npm run verify` passed with 27 checked files, zero Astro diagnostics and 12 Node tests. Production and GitHub Pages builds both passed static verification of 25 pages. The final local build uses the production domain configuration.
- Chromium checks (embedded browser): pages in all three languages at 1280, 390 and 320 px, light and dark appearance at 1280 px, and 180% text at 320 px on the Simplified deletion page. No horizontal overflow was found. The contents disclosure opened by press with 44 px rows. Its links and the `#premium` fragment placed headings below the sticky header. The language menu opened by press and by Enter, closed with Escape and kept the document. Root copies redirected with a saved language and with the device language, keeping query and fragment.
- Not exercised: Safari, Firefox, physical devices, JavaScript disabled, reduced motion, the device-language change event and a keyboard-only pass through the page. The receipt checker was not tested; it remains on the app origin. Publication remains pending. The app's own links change separately and should ship after the website.
# Device defaults and header motion — 19 November 2026

- Header controls retain their resting position on hover. Get Bookkin uses a left-to-right background swipe and horizontal arrow feedback. Browser measurements confirmed identical before/after vertical positions for the download link, navigation link, theme button, language button and brand.
- The language menu uses a 180 ms fade/scale entrance and a 140 ms exit. Verified rapid open/close reversal, Escape focus return, Tab dismissal, default checked device-language entry, and immediate reduced-motion changes.
- Manual language/theme choices now use sessionStorage for the current tab visit. A fresh tab uses device settings. Verified a Hong Kong device preference routing to Traditional Chinese with dark appearance, manual English/light choices surviving navigation and reload in that tab, and a separate fresh tab using device settings with empty session preferences.
- Eleven emitted bootstrap cases passed for session choices, device preferences, invalid/denied storage and retained query/section links. Persistent preferences from the earlier implementation no longer set new-visit defaults.
- Menu bounds remained inside the viewport for EN/Hant/Hans at 320, 390 and 1280 px, including 180% text at 320 px. No horizontal overflow was found.
- `npm run verify` passed with 23 checked files, zero Astro diagnostics and 12 Node tests. Production and GitHub Pages builds both passed static verification. The final local build uses the production domain configuration.
- A concurrent scrollbar addition had a TypeScript timer error. Qualifying its existing timer as window.setTimeout resolves the browser/Node type mismatch.
- Browser checks used Chromium. Publication remains pending.
# Header and preview refinements — 19 November 2026

- Added a localized 44 px sun/moon control. Verified the actual 450 ms circular View Transition, icon rotation, fallback colour fade, reduced-motion instant update, keyboard activation, persistence across language pages and continued device changes until a manual choice.
- Evaluated seven emitted head-bootstrap cases covering saved light/dark, device preferences, invalid values and denied storage. Also exercised a browser with unavailable View Transitions and failed storage writes.
- Removed both web-app CTAs and the complete Take a look inside cue. Updated the static verifier to enforce these removals and the theme control.
- Shared phone frames use 2 px padding and a 1 px edge. The hero's resting angle is three degrees. Header hover feedback uses animated underlines, small lifts, soft icon surfaces and arrow movement, with reduced-motion overrides.
- Full screenshots fit the flexible popup centre. Across 18 EN/Hant/Hans × light/dark × 320/390/1280 px browser cases, every popup fitted its image with no internal or outer scrolling. No page had horizontal overflow. All three locales also passed at 844 × 390 and at 180% text on 320 px.
- Preview screen switching, Escape and focus return were exercised. The no-script fallback retains three readable chapters and hides the inactive theme control.
- `npm run verify` passed with 21 files checked, zero Astro diagnostics and 12 Node tests. Production and GitHub Pages path builds both passed the static verifier. The final local build uses the production configuration.
- Verification used Chromium browser emulation. Publication remains pending.
# Redesign verification — 19 November 2026

The neighbourhood bookshop redesign is implemented locally in the website main checkout. Publication remains pending.

- Restored dependencies with `npm ci` against the existing lockfile. Package manifests are unchanged.
- `npm run verify` passed with 20 checked files, zero Astro diagnostics, 12 Node tests, production assets, localized metadata, sitemap and decoded Google Play QR.
- A separate build with `SITE_URL=https://bookkin-official.github.io/bookkin-website/` passed the same static verifier. The final local `dist` uses the production domain configuration.
- Chromium browser checks covered EN, Traditional Chinese and Simplified Chinese at 320, 390 and 1280 px, in light and dark appearance. No horizontal overflow was found. At 320 px, 180% text sizing also reflowed without horizontal overflow for all three editions.
- Shelf selection, Arrow/End navigation, mobile menu section navigation, screenshot dialog, keyboard image scrolling, Escape and focus restoration were exercised. Reduced motion produced zero active animations and automatic scrolling. This is browser emulation of the preference.
- The root URL honoured a saved manual language, restored a Hong Kong browser preference through Use device language, and preserved `#download`. A reviewer also evaluated six emitted redirect cases including denied storage and ordered language preferences.
- With JavaScript disabled, the root displayed English, all three feature chapters remained readable, enhancement controls stayed hidden and language/image links remained available.
- Nine actual Flutter fixture captures passed their render checks at 780 × 1688. Captures demonstrate local sample content. See `scripts/fixtures/README.md`.
- The existing chat embed is retained. Its provider returned HTTP 404 during localhost testing, so this pass does not verify live chat service. Safari, Firefox, physical-device camera use, live recognition and an actual Play Store installation were not exercised.
- `git diff --check` passed. Application source retains its original unrelated working-tree edit.

The records below describe earlier website revisions.
# 验证记录

日期：2026-10-04。范围：独立 Bookkin 官网；现有应用与 DNS 未改动。

当前展示更新：按用户要求移除 Coming soon、尚未上线等预告文案。按用户最新要求，iOS 和 Android 下载组件始终展示；没有链接时使用不跳转的原生 disabled 按钮。填入真实商店链接后自动启用下载入口。正式产品文案和现有网页版入口直接展示。以下首发验收中的 Coming soon 为历史状态。此次更新已通过 9 项配置测试、Astro 检查、静态构建及资源/二维码验证。

## 已完成

| 项目 | 结果与证据 |
| --- | --- |
| 产品真实性 | 对照现有产品实现核对书架、扫描与录入、收藏与集合、读者发现与关注、社区发布/点赞/保存/评论。未宣称未核实的商店发布、私信送达或电子书阅读能力。 |
| 产品画面 | 三张实际 Flutter 界面截图，390 × 900 逻辑像素、2× 导出；使用本地示例内容，非线上账户。已逐张检查可见字段、头像与数量。来源、替换方法及素材性质见 [ASSETS.md](../ASSETS.md)。 |
| 发布文件检查 | 已检查待发布源码、配置、工作流、依赖清单及素材清单；未发现私有应用源码、后端、密钥、账户存储、真实用户数据或内部部署配置。安全关键字命中为文档说明、GitHub 标准权限或测试占位数据。此项为限定范围检查，不作绝对安全保证。 |
| 配置与下载测试 | `npm test`：**9 个测试全部通过**。覆盖项目/域名根路径、无下载时不生成链接、TestFlight 标识、商店优先级、正式 APK 严格布尔确认与非空版本、HTTPS/Contact 校验。测试使用独立示例配置。 |
| Astro 检查 | 本次主任务 `astro check`：**0 errors、0 warnings、0 hints**。 |
| 两种部署路径 | 本次主任务静态构建与产物验证通过：默认 `/bookkin-website/`，以及临时 `https://website.example.com/` 根路径。示例域名仅用于兼容性测试。最终产物已恢复默认 GitHub Pages 地址。 |
| 默认产物复核 | 独立执行 `node scripts/verify-build.mjs` 通过：13 个页面资源、字体、锚点、canonical、分享元数据、sitemap，以及二维码实际解码值。二维码为 `https://k1256799586.github.io/bookkin-website/#download`。 |
| 工作流 | 使用 GitHub 官方 Pages Actions，构建后部署；PR 仅检查。检查域名根路径后重新构建真实项目路径，只上传最终 `dist`。部署 job 具备 Pages/OIDC 权限并依赖构建结果。 |
| 可公开范围与状态 | 两个平台均为不可点击的 Coming soon；未分发 debug APK。未确认的 Contact、Privacy、Terms 留空，不生成无效页脚链接。官网不收集账户资料，不包含登录、支付或应用后端。 |

`robots.txt` 在 GitHub 默认项目子目录下不具有爬取规则效力；根路径限制与 sitemap 提交方法已记录在 [托管说明](./hosting.md)。本次检查未把子目录 robots.txt 的存在当作搜索引擎已采用的证据。

## 线上与浏览器验收

- 2026-10-04，部署提交 `add7900` 的 [GitHub Actions 工作流](https://github.com/k1256799586/bookkin-website/actions/runs/37197550887) **success**。公开官网 [https://k1256799586.github.io/bookkin-website/](https://k1256799586.github.io/bookkin-website/) 返回 **HTTPS 200**。公开源仓库与原私有应用仓库独立。
- 独立 HTTP 验收检查 28 个 URL：首页及全部 23 项引用资源（含 9 个字体）正常；favicon、App icon、分享图、二维码、sitemap 与 robots 内容类型正确，无混合内容或意外跳转。
- 线上二维码像素实际解码为 `https://k1256799586.github.io/bookkin-website/#download`；canonical 与 sitemap 使用相同部署根地址。不存在的子路径返回真正的 HTTP 404、Bookkin 自定义错误页和 `noindex`。
- 浏览器检查 320 px、390 px 手机、768 px 平板和 1440 px 桌面宽度：无横向溢出；手机保留顶部 Download，下载区可见真实平台状态和网页版入口。桌面显示可识别的二维码。
- Features、How it works、Download 与返回顶部锚点可用；下载区定位在固定导航下方。Enter 可打开/关闭原生 FAQ，Tab 可移动到导航，键盘焦点有明确轮廓。图片具备说明性替代文字，装饰图形隐藏于辅助技术。
- 正文颜色计算对比度为 5.00:1，卡片正文 5.41:1，主文字 13.70:1，浅绿区正文 5.19:1。`prefers-reduced-motion: reduce` 的 CSS 关闭平滑滚动、过渡和动画；该规则已代码核对，未修改用户系统偏好做实机切换。
- 线上浏览器控制台未见错误或警告，真实 App 截图已逐一确认加载。桌面与手机的官网效果截图随交付提供，存放于本地 `.local/screenshots/`，不随网站发布。

## 2026-10-04 设计与交互优化

保留原品牌、真实截图、发布状态和全部产品入口。本轮使用相同视口记录优化前后的实际浏览器画面，截图保存在交付目录，未打包进公开站点。

- 重排手机首屏，将书架内容提前到第一屏；真实截图仍可打开完整画面。桌面默认页面约从 5,797 px 缩短到 3,928 px，390 px 手机约从 7,308 px 缩短到 4,501 px。
- 三项产品介绍改为手动导览，支持鼠标、触摸以及方向键、Home、End；ARIA 选择状态、面板可见性与焦点一致。320 px 下各面板高度相同，切换不会推移下方内容。
- 原图预览使用原生 dialog；已验证真实图片加载、Escape、关闭按钮、焦点返回与背景滚动恢复。手机原生菜单支持选中后关闭及 Escape 返回菜单按钮。
- 动效为 500 ms 首屏进入、440 ms 单次滚动进入与 280 ms 导览切换；没有自动轮播或循环漂浮。操作不等待动效。构建后的交互脚本约 4.6 KB，gzip 约 1.9 KB。
- 通过临时 CSP `script-src 'none'` 服务，在浏览器中确认脚本完全被阻止时，三个介绍面板全部可读，FAQ、菜单和原图链接仍工作。测试服务未进入发布文件。
- 低动态分支以本地响应替换做确定性模拟：JS 媒体查询视为匹配，CSS 对应媒体规则生效。已验证无位移、opacity=1、transition=0s、scroll-behavior=auto；导览、预览关闭及焦点返回仍正常。**这不是实际切换操作系统偏好的实测**；运行中偏好变更取消动画的逻辑已代码审阅。
- 320、390、768、1440 px 浏览器视口检查无横向溢出。主路径控制台无错误或警告；图片显示正确。未进行实体 iOS/Android 设备或全部浏览器引擎测试。
- `astro check` 15 个文件：0 errors、0 warnings、0 hints；现有 9 项下载和配置测试通过。自定义域名根路径和默认项目路径重新构建并验证，包含新 JS、预览图片、字体、canonical、sitemap 与 QR。

## 最终展示与交互打磨

- 产品导览改为章节式导航，配简短说明、选择下划线、进度与下一项入口；手动切换并保留方向键、Home/End 支持。下一项会滚动回章节入口并聚焦当前标签。
- 下载区使用两枚清晰的平台按钮，去除重复的卡片套按钮结构；网页版入口改为次要文字链接。按用户要求，未配置商店 URL 时两枚按钮仍完整显示但不跳转，且没有预告占位文案。
- 实际截图进入三屏画廊，支持手动选择、左右方向键、原尺寸链接、加载反馈及失败回退。每次打开或切换重置图片位置，关闭立即恢复来源焦点。320 px 手机可完整显示画廊且无横向溢出。
- 修正浅/深背景的键盘焦点描边；手机菜单随键盘焦点离开而关闭，并加入短促展开动效和关闭图标反馈。导航跟随当前区块，首屏轻微错峰进入，深链接跳过屏幕外的首屏动效。
- 在 320、390、768、1440 px 浏览器视口检查布局。实测章节下一项、画廊按钮与方向键、Escape、焦点恢复、菜单 Tab 退出和下载按钮状态。所有图片均为原有真实界面素材。
- CSP 禁止脚本时三个产品面板仍全部可读，增强控件隐藏，原生下载按钮保持禁用。低动态分支通过本地响应替换进行确定性模拟：章节、菜单及画廊仍可用，位移为 none、过渡为 0s、滚动为 auto；此项不是实体设备系统偏好切换实测。
- Astro 检查通过（15 文件、0 errors/warnings/hints），9 项配置测试通过。交互脚本约 8.8 KB（gzip 3.3 KB），未新增运行时依赖。两种发布路径通过静态产物检查；正式产物保持 GitHub Pages 项目路径。

## 简约化收尾

- 删除首屏附加口号、重复卖点横条、装饰文字、章节编号/说明/下一项按钮、重复截图链接。产品介绍各保留一个标题、一句具体价值与真实截图。
- 首屏展示书架，产品区默认展示读者，减少连续重复画面；三个页面仍可手动切换与打开画廊。
- 三步入门精简为实际操作；下载区只保留标题、两个平台按钮、网页版与二维码。FAQ 从五项缩为三项，页脚缩为单行。
- 1440 px 桌面默认页面约 2,872 px，390 px 手机约 3,237 px；相较上一轮分别减少约 29%。320、390、768、1440 px 检查无横向溢出。
- 修复手机菜单在指针点击时提前关闭导致链接未跳转的问题：只在 Tab 离开后收起，链接保持可见直到默认跳转完成。浏览器实测 Features 跳转成功、菜单关闭，Tab 离开后仍收起。
- 重新验证标签选择与 Home 键、真实截图加载、Escape 关闭和焦点返回、平台禁用状态及资源加载；主路径控制台无警告或错误。保留原有轻量动效、低动态分支及无脚本回退。
- `npm run verify` 通过：Astro 0 errors/warnings/hints、9 项配置测试、产物资源/路径/metadata/sitemap/QR 检查。未改变现有应用、发布配置、域名或 DNS。

## 未执行的接入

自定义域名仍待用户确定。TXT 验证、Pages Custom domain 绑定、Squarespace DNS 与新域名 HTTPS 尚未执行。现有应用入口和 DNS 均未改动。完整操作表见 [Squarespace 接入说明](./domains.md)。

## 仍缺少的资料

- 可验证的 App Store / Google Play / TestFlight 入口；如提供 APK，需正式签名发布包、版本及分发地址。
- 确认可公开使用的联系方法、Privacy 与 Terms 页面。
- 最终官网域名或明确可用的子域名；接入步骤见 [域名说明](./domains.md)。

这些缺失项不阻止静态介绍官网发布；在资料确认前保持当前准确状态。
