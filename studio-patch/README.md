# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

© 2026 Misakago / LangCore Live2D Studio Contributors. [Source license / 源码许可 AGPL-3.0-only](AGPL-3.0.txt). [Original model notice / 原模型署名](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt). No reference model assets are included. 本补丁不含语核酱素材。

## 幻光 1.22 网页与源码对比 / Hosted vs. patched Huanguang 1.22

网页通过仓库加载正视角色和正视跟随预设。自行编译后，可在同一角色上自动校准面捕、抑制微小抖动、限制转向速度并在信号丢失后平滑回中。  
The hosted Studio reads the character and its camera preset. Building Studio with the [cumulative patch](huanguang-1.22.patch) adds startup calibration, a small neutral zone, controlled reversals and recovery from tracking loss on the same character.

1.22 的八束前发共享一个弹簧，每束分别延迟回弹。耳机不继承呆毛或猫耳弹跳。中线和腰线以绑定数据为准。  
The eight locks share a spring and settle at different rates. The headset ignores crown-tuft and ear bounce. The rig defines the centerline and waist alignment.

[上一版补丁 / 1.21 patch](huanguang-1.21.patch) · [原版说明 / Original 1.21 instructions](https://github.com/HGNICK/huanguang-live2d1.0/blob/b949cd44fc7d78efa5dd33e22536b78331328840/studio-patch/README.md)

**应用补丁 / Apply the patch**

在提供的 `langcore-source_2.zip` 全新解压目录中执行，使用 Node 24。仅应用 1.22 累计补丁。  
Run from a clean extraction of the supplied Studio 1.0.0 archive with Node 24. Apply the 1.22 patch once.

```sh
git apply --check /path/to/huanguang-1.22.patch
git apply /path/to/huanguang-1.22.patch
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
python preflight.py
node tools/audit.mjs /path/to/unmodified/langcore-live2d-studio --portrait=neutral.png
node tools/audit.mjs /path/to/patched/langcore-live2d-studio --patched
node tools/plates.mjs neutral.png
```

[验证结果 / Results](../logs/README.md) · [历史补丁说明 / Previous patches](../logs/studio-through-1.20.md) · [VTube Studio 模型要求 / VTube Studio model requirements](https://github.com/DenchiSoft/VTubeStudio/wiki/Loading-your-own-Models)

本仓库提供 LangCore 角色包。VTS 需要另外导出 Cubism 模型，再用 `python preflight.py /path/to/export` 检查引用。  
This package targets LangCore. Local VTS playback requires a separate Cubism export. Check its file references with `python preflight.py /path/to/export`.
