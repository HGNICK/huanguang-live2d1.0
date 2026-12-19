# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

© 2026 Misakago / LangCore Live2D Studio Contributors. [Source license / 源码许可 AGPL-3.0-only](AGPL-3.0.txt). [Original model notice / 原模型署名](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt). No reference model assets are included. 本补丁不含语核酱素材。

## 幻光 1.28 与原版 Studio 对比 / Huanguang 1.28 vs. supplied Studio

[1.28 累计补丁 / Cumulative patch](huanguang-1.28.patch) · [分层与测试 / Layers and tests](../logs/README.md#v1-28-0)

在提供的 Studio 1.0.0 干净副本上单独使用 1.28 补丁，支持 1.25 至 1.28 版的关节和发束控制。

Use Node 24 and a clean copy of the supplied Studio 1.0.0 source. Apply only the 1.28 cumulative patch. The patch recognizes the Ikaros head variant and retains Huanguang controls for versions 1.25.0 through 1.28.0.

```sh
git apply --check /path/to/huanguang-1.28.patch
git apply /path/to/huanguang-1.28.patch
npm ci
npm test
npm run build
npm run dev
```

## 幻光 1.27 与原版 Studio 对比 / Huanguang 1.27 vs. supplied Studio

[1.27 累计补丁 / Cumulative patch](huanguang-1.27.patch) · [检查结果 / Test results](../logs/README.md#v1-27-0)

请在提供的 Studio 1.0.0 干净源代码上仅应用 1.27 补丁。该补丁支持 1.25、1.26 和 1.27 模型。
Use a clean copy of the supplied Studio 1.0.0 source and Node 24. This patch includes the earlier changes and enables the Huanguang controls for 1.25.0, 1.26.0 and 1.27.0. Apply it once.

```sh
git apply --check /path/to/huanguang-1.27.patch
git apply /path/to/huanguang-1.27.patch
npm ci
npm test
npm run build
npm run dev
```

## 幻光 1.26 与原版 Studio 对比 / Huanguang 1.26 vs. supplied Studio

[1.26 累计补丁 / Cumulative patch](huanguang-1.26.patch) · [测试 / Checks](../logs/README.md#v1-26-0)

在提供的 Studio 1.0.0 干净源码上只应用 1.26 补丁。使用 Node 24。  
Use Node 24 in a clean extraction of the supplied Studio 1.0.0 source. Apply the cumulative 1.26 patch once.

```sh
git apply --check /path/to/huanguang-1.26.patch
git apply /path/to/huanguang-1.26.patch
npm ci
npm test
npm run build
npm run dev
```

导入 HGNICK/huanguang-live2d1.0，选择正视或素体。  
Import HGNICK/huanguang-live2d1.0 and select Front or Mannequin. The older patches and instructions below remain available for comparison.

## 幻光 1.25 与原版 Studio 对比 / Huanguang 1.25 vs. supplied Studio

[1.25 累计补丁 / Cumulative patch](huanguang-1.25.patch) · [1.24 旧版说明 / Archived 1.24 instructions](https://github.com/HGNICK/huanguang-live2d1.0/blob/9acf1d3ec547022bd6a9ececb5409b4ca1bfd48e/studio-patch/README.md) · [测试 / Checks](../logs/README.md)

网页读取公用发顶网格、发丝贴图与衣袖顺序。补丁在各发束回弹时增加局部弯曲，发根固定，两侧位移最多各 0.62 个模型单位，静止后归零。  
The hosted rig carries the shared crown transform, fine strands and sleeve order. The patch applies a small extra bend across a moving lock as it settles. The offset tapers to zero at the root and is capped at 0.62 model unit per edge. A steady spring produces no extra bend.

在原始源码上测试，477 项通过，3 项跳过。  
Tests on the patched source passed 477 checks and skipped three. The production build completed.

## 幻光 1.24 与原版 Studio 对比 / Huanguang 1.24 vs. supplied Studio

[1.24 累计补丁 / Cumulative patch](huanguang-1.24.patch) · [测试 / Checks](../logs/README.md) · [原 1.23 说明 / Archived 1.23 instructions](https://github.com/HGNICK/huanguang-live2d1.0/blob/4f8250baea7e2cfaa1a3e679d0683d1c39fd5faf/studio-patch/README.md)

网页可载入新脸型、眼睛、外套及八片躯干。源码补丁为幻光增加双侧闭眼联动，保留单眼眨眼，并使五片胸前网格按同一模型坐标呼吸。  
The hosted package contains the revised face, eyes, jacket and eight torso meshes. The local patch coordinates near-closed lids while retaining winks. Five chest and shirt meshes sample one breathing field in model coordinates so their overlaps travel together. The patched build also curves the upper lids during closure.

## 幻光 1.23 与原版 Studio 对比 / Huanguang 1.23 vs. supplied Studio

[1.23 累计补丁 / Cumulative patch](huanguang-1.23.patch) · [角色验证 / Checks](../logs/README.md) · [原 1.22 说明 / Archived 1.22 instructions](https://github.com/HGNICK/huanguang-live2d1.0/blob/57d7c3bbfc250e2209e144926bc15e1dc897f70f/studio-patch/README.md)

以用户提供的 Studio 1.0.0 源码为基线。以下上游贡献保留原作者署名，幻光仅移植相关部分。  
The supplied Studio 1.0.0 archive remains the base. The following changes retain their upstream credit.

- [Misakago #392](https://github.com/Misakago/langcore-live2d-studio/commit/82615f1178c948c1aa1784541c296acc90db1b20) · [2217173240/langcore-live2d-studio](https://github.com/2217173240/langcore-live2d-studio) · `78de8a97c5ae`, `eaab952d648f` · Co-author Claude Fable 5.2. 沿用固定步长摆链和物理输入低通。 Ported fixed-step pendulum integration, soft travel limits and input filtering before force limits.
- [Misakago #403 · checked main](https://github.com/Misakago/langcore-live2d-studio/commit/862be4da95f6ff88416370db070e20014f9efa2e) · 参考长帧重置逻辑，暂停超过 250 毫秒后清除弹簧残余。 Adapted the pause guard to clear spring state after a gap over 250 ms. OBS integration is outside this patch.

幻光补丁让三个发区内的发束错时回弹，左右上衣支撑片分别响应肩部输入，并在自然闭眼时封闭遮罩。  
Huanguang adds separate response times to the three hair rows, drives the two fitted panels from their corresponding shoulders, and closes the eye masks at the end of a blink.

### 幻光 1.22 网页与源码对比（历史） / Hosted vs. patched Huanguang 1.22 (archive)

网页通过仓库加载正视角色和正视跟随预设。自行编译后，可在同一角色上自动校准面捕、抑制微小抖动、限制转向速度并在信号丢失后平滑回中。  
The hosted Studio reads the character and its camera preset. Building Studio with the [cumulative patch](huanguang-1.22.patch) adds startup calibration, a small neutral zone, controlled reversals and recovery from tracking loss on the same character.

1.22 的八束前发共享一个弹簧，每束分别延迟回弹。耳机不继承呆毛或猫耳弹跳。中线和腰线以绑定数据为准。  
The eight locks share a spring and settle at different rates. The headset ignores crown-tuft and ear bounce. The rig defines the centerline and waist alignment.

[上一版补丁 / 1.21 patch](huanguang-1.21.patch) · [原版说明 / Original 1.21 instructions](https://github.com/HGNICK/huanguang-live2d1.0/blob/b949cd44fc7d78efa5dd33e22536b78331328840/studio-patch/README.md)

## 幻光 1.25 与干净源码对比 / Apply 1.25 to a clean source tree

在提供的 `langcore-source_2.zip` 全新解压目录中执行，使用 Node 24。仅应用 1.25 累计补丁。  
Run from a clean extraction of the supplied Studio 1.0.0 archive with Node 24. Apply the cumulative 1.25 patch once. Use a clean archive for this patch and keep a separate unmodified copy for comparison.

```sh
git apply --check /path/to/huanguang-1.25.patch
git apply /path/to/huanguang-1.25.patch
npm ci
npm test
npm run build
npm run dev
```

打开后导入 `HGNICK/huanguang-live2d1.0`。面捕开始时正视镜头约半秒。更换坐姿时可使用手动校准。  
Import `HGNICK/huanguang-live2d1.0` into the running app. Face forward for about half a second when tracking starts. Use **Zero** to recalibrate after changing your seating position.

**复查角色包 / Verify the package**

在幻光仓库根目录运行。需要 Python 3.10+、Pillow、Node 24 和 Chromium。先用原版导出网格，再复查补丁版。图示字体为 Noto Sans CJK SC。  
Run from the Huanguang repository root with Python 3.10+, Pillow, Node 24 and Chromium. Run the stock audit first to export the grid, then compare with a patched build. The diagram generator uses Noto Sans CJK SC.

```sh
npm install --no-save sharp@0.35.6 esbuild playwright
npx playwright install chromium
node tools/build-rig.mjs
node tools/check-seams.mjs
node tools/audit.mjs /path/to/unmodified/langcore-live2d-studio --portrait=neutral.png
python preflight.py
node tools/audit.mjs /path/to/patched/langcore-live2d-studio --patched
node tools/plates.mjs neutral.png
node tools/turns.mjs /path/to/unmodified/langcore-live2d-studio /tmp/turns
node tools/turns.mjs /path/to/patched/langcore-live2d-studio /tmp/turns-patched
cmp /tmp/turns/turns.csv /tmp/turns-patched/turns.csv
node tools/turn-sheet.mjs /tmp/turns
node tools/turns.mjs /path/to/unmodified/langcore-live2d-studio /tmp/previous-turns /path/to/huanguang-1.24
node tools/check-crown.mjs /tmp/previous-turns /tmp/turns
node tools/sleeves.mjs /path/to/unmodified/langcore-live2d-studio /tmp/previous /path/to/huanguang-1.24
node tools/sleeves.mjs /path/to/unmodified/langcore-live2d-studio /tmp/current
node tools/sleeves.mjs /path/to/patched/langcore-live2d-studio /tmp/patched
node tools/wardrobe-study.mjs /tmp/previous-turns /tmp/turns /tmp/previous /tmp/current /tmp/patched
node tools/preview.mjs /path/to/patched/langcore-live2d-studio /tmp/huanguang-frames
```

[验证结果 / Results](../logs/README.md) · [历史补丁说明 / Previous patches](../logs/studio-through-1.20.md) · [VTube Studio 模型要求 / VTube Studio model requirements](https://github.com/DenchiSoft/VTubeStudio/wiki/Loading-your-own-Models)

本仓库提供 LangCore 角色包。VTS 需要另外导出 Cubism 模型，再用 `python preflight.py /path/to/export` 检查引用。  
This package targets LangCore. Local VTS playback requires a separate Cubism export. Check its file references with `python preflight.py /path/to/export`.
