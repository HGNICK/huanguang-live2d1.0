# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

© 2026 Misakago / LangCore Live2D Studio Contributors. [Source license / 源码许可 AGPL-3.0-only](../studio-patch/AGPL-3.0.txt). [Original model notice / 原模型署名](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt). No reference model assets are included. 本补丁不含语核酱素材。

[返回更新目录 / Back to index](../studio-patch/README.md) · [当前补丁 / Current patch](../studio-patch/README.md)

## 1.20 与 1.19 对比 / Comparing 1.20 and 1.19

[累计补丁 / Cumulative patch](../studio-patch/huanguang-1.20.patch) · [静止姿势对比 / Rest pose comparison](../logs/neck-1.20.jpg)

用提供的原始源码包单独应用 1.20 补丁。补丁的版本匹配已更新，基础校正位于幻光模型中。  
Apply only the 1.20 patch to a clean copy of the supplied langcore-source_2.zip using the commands below with 1.20 in the patch filename. The patch updates version checks. The alignment changes are in the character package.

## 1.19 与 1.18 对比 / Comparing 1.19 and 1.18

[累计补丁 / Cumulative patch](../studio-patch/huanguang-1.19.patch) · [图层检查 / Layer checks](../logs/README.md)

用所提供的干净源码包单独应用 1.19 补丁。正视版在物理计算前回中，转头版保留方向输入。手套和袖子的新图层跟随同一碰撞修正。  
Apply only this patch to a fresh extraction of the supplied langcore-source_2.zip. The front rig uses webcam centering before physics. The turning rig retains direction input. The split glove and sleeve meshes share the wrist clearance correction.

```sh
git apply --check /path/to/huanguang-1.19.patch
git apply /path/to/huanguang-1.19.patch
npm ci
npm test
npm run build
```

在幻光仓库根目录运行以下命令可重建图层并复查。审计命令的参数是未打补丁的 Studio 源码目录。  
In the Huanguang repository root, rebuild the layers and check against the supplied stock Studio renderer. Use Node 24, Python 3.10+ with Pillow and an installed Chromium browser. Set CHROME_BIN to its executable if using a custom install.

```sh
npm install --no-save sharp@0.35.6 esbuild playwright
npx playwright install chromium
node tools/build-rig.mjs
python preflight.py
node tools/audit.mjs /path/to/unmodified/langcore-live2d-studio
```

## 1.18 与 1.17 对比 / Comparing 1.18 and 1.17

2026-12-16 · [累计补丁 / Cumulative patch](../studio-patch/huanguang-1.18.patch) · [测试记录 / Checks](../logs/README.md)

在提供的源码包全新副本中单独应用 1.18 补丁。幻光 1.18 的摄像头模式默认正视，保留真人眨眼、单眼眨动和口型。手动模式仍能调整九向姿势。公开网站需另选面捕预设。  
Apply only the 1.18 patch to a clean extraction of the supplied langcore-source_2.zip. With the Huanguang 1.18 rig, webcam mode centers head, torso and gaze before physics, retaining live blinks, winks and speech. Manual mode retains nine-way posing. The public host runs its own code and requires a separate preset selection.

```sh
git apply --check /path/to/huanguang-1.18.patch
git apply /path/to/huanguang-1.18.patch
npm ci
npm test
npm run build
npm run dev
```

## 1.17 与 1.16 对比 / Comparing 1.17 and 1.16

2026-12-16 · [完整源码差异 / Full patch](../studio-patch/huanguang-1.17.patch) · [测试记录 / Checks](../logs/README.md)

在原始源码包解压目录单独应用 1.17。面捕时减轻半睁眼，保留闭眼和单眼眨动。耳机继续隐藏。  
Use only the cumulative 1.17 patch with Huanguang 1.17.0 and a fresh extraction of the supplied langcore-source_2.zip. The camera correction opens relaxed lids slightly while preserving closure and deliberate winks. Keep the headset hidden.

```sh
git apply --check /path/to/huanguang-1.17.patch
git apply /path/to/huanguang-1.17.patch
npm ci
npm test
npm run build
npm run dev
```

## 1.16 与 1.15 对比 / Comparing 1.16 and 1.15

2026-12-16 · [完整源码差异 / Full patch](../studio-patch/huanguang-1.16.patch) · [检查记录 / Checks](../logs/README.md)

从提供的源码包解压目录单独应用 1.16 补丁。头部回中时滤除小幅偏差，保留主动转头、点头和单眼眨动。耳机继续隐藏。  
Apply only the cumulative 1.16 patch to a clean copy of the supplied langcore-source_2.zip. Use Huanguang 1.16.0. Small camera offsets settle to neutral. Paired lids follow relaxed blinks together while a pronounced wink remains independent. All nine pitch and yaw endpoints remain available. The headset stays hidden.

```sh
git apply --check /path/to/huanguang-1.16.patch
git apply /path/to/huanguang-1.16.patch
npm ci
npm test
npm run build
npm run dev
```

## 1.15 与 1.14 对比 / Comparing 1.15 and 1.14

2026-12-16 · [完整源码差异 / Full patch](../studio-patch/huanguang-1.15.patch) · [验证记录 / Checks](../logs/README.md)

在用户提供的原始源码目录单独应用 1.15 补丁，加载幻光 1.15.0。面向正前方、睁眼点击校准。  
Apply only this cumulative patch to a clean copy of the supplied langcore-source_2.zip. Load Huanguang 1.15.0, enable webcam tracking and press **Zero** with both eyes open. The updated webcam path uses gaze and blink calibration, synchronizes small lid differences, preserves winks and suppresses roll and translation before physics. Hosted JSON presets work independently.

```sh
git apply --check /path/to/huanguang-1.15.patch
git apply /path/to/huanguang-1.15.patch
npm ci
npm test
npm run build
npm run dev
```

## 1.14 与 1.13 对比 / Comparing 1.14 and 1.13

2026-12-16 · [完整源码差异 / Full patch](../studio-patch/huanguang-1.14.patch) · [检查记录 / Checks](../logs/README.md)

在用户提供的原始源码目录内单独应用 1.14 补丁，加载幻光 1.14.0。保留躯干直立，恢复头部左右、上下转动。眼睛共用视线，回中时消除残余晃动。  
Apply only this patch to a clean extraction of the supplied langcore-source_2.zip. Load Huanguang 1.14.0. The torso stays upright while head yaw and pitch follow input. Both eyes share gaze and settle within a 0.035 dead zone. The 1.14 solver uses separate critically damped responses for the head, gaze, breathing, bust, hair, cloth and ties.

```sh
git apply --check /path/to/huanguang-1.14.patch
git apply /path/to/huanguang-1.14.patch
npm ci
npm test
npm run build
npm run dev
```

## 1.13 与 1.12 对比 / Comparing 1.13 and 1.12

2026-12-15 · [完整源码差异 / Full patch](../studio-patch/huanguang-1.13.patch) · [AGPL-3.0-only](../studio-patch/AGPL-3.0.txt)

从用户提供的原始 langcore-source_2.zip 解压目录运行。只应用 1.13 补丁，然后加载幻光 1.13.0。  
Use a clean extraction of the supplied Studio source, replace the local patch path, apply only 1.13 and load Huanguang 1.13.0.

```sh
git apply --check /path/to/huanguang-1.13.patch
git apply /path/to/huanguang-1.13.patch
npm ci
npm run build
npm test
npm run dev
```

改用每只手 56 个轮廓采样点估算间距。双手高度有重叠且水平间距低于 18 个模型像素时，修正逐渐介入。此方法只处理双手接近，不包含手臂与躯干碰撞，也不支持双手刻意交叠。  
The patch samples 56 outline points per hand on the deformed meshes. Correction eases in below 18 model pixels of horizontal clearance when the vertical spans overlap. It addresses hand proximity only. It does not handle torso collisions or intentional hand overlap.

测试 / Checks · 144 poses combine four arm positions per side with three wrist settings per side at 32° elbow flexion. The wrist binding error remained below 0.001 model pixels. 双肘弯曲 32° 时，每侧分别测试四个手臂位置和三个手腕角度，腕部绑定误差低于 0.001 个模型像素。

## 1.12 与 1.11 对比 / Comparing 1.12 and 1.11

2026-12-15 · [完整源码差异 / Full patch](../studio-patch/huanguang-1.12.patch) · [AGPL-3.0-only](../studio-patch/AGPL-3.0.txt)

从原始 langcore-source_2.zip 解压目录运行，仅应用 1.12 补丁，导入幻光 1.12.0。  
Use a clean extraction of the supplied Studio source. Substitute the local patch path. Apply only this patch and import Huanguang 1.12.0.

```sh
git apply --check /path/to/huanguang-1.12.patch
git apply /path/to/huanguang-1.12.patch
npm ci
npm run build
npm test
npm run dev
```

物理开启时，左右肩独立使用临界阻尼响应。关闭物理或重置会清除肩部延迟。内收角度限制只取决于同侧肩肘腕输入，不能检测所有手部碰撞。  
With physics enabled, each shoulder uses a critically damped response. Resetting or disabling physics clears the delay. The inward reach limit uses joint inputs from the same arm and cannot detect every possible hand collision.

回归测试 / Regression test · `tests/huanguang.test.mjs` checks independence, settling, reset and physics-off behavior at 30, 60 and 120 Hz. 测试覆盖左右独立性、稳定性、重置与关闭物理。

## 1.11 与 1.10 对比 / Comparing 1.11 and 1.10

2026-12-15 · [完整源码差异 / Full patch](../studio-patch/huanguang-1.11.patch) · [AGPL-3.0-only](../studio-patch/AGPL-3.0.txt)

从原始 langcore-source_2.zip 解压目录运行，只应用 1.11 补丁。  
Apply only the 1.11 patch from a clean extraction of the supplied source. Substitute the local patch path.

```sh
git apply --check /path/to/huanguang-1.11.patch
git apply /path/to/huanguang-1.11.patch
npm ci
npm run build
npm run dev
```

加载幻光 1.11.0。调整后的头带依赖九轴网格。标准版请开启此选项。补丁版保留正面锁定，并在本地物理输出上平滑呼吸、胸部和发束响应。  
Load Huanguang 1.11.0. Enable nine-axis head grids in standard Studio for the headband adjustment. The patch keeps the forward lock and filters breathing, chest and hair channels in the local physics pipeline.

测试使用 80 帧脚本预览，逐帧检查头带下方的透明间隙。结果仅适用于测试姿势和分辨率。  
All 80 frames of the scripted preview were checked for transparent gaps under the arch. Results apply to the tested poses and resolution.

## 1.10 与 1.9 对比 / Comparing 1.10 and 1.9

2026-12-15 · [完整源码差异 / Full source patch](../studio-patch/huanguang-1.10.patch) · [AGPL-3.0-only](../studio-patch/AGPL-3.0.txt)

使用未修改的 langcore-source_2.zip 源码，仅应用 1.10 补丁。已包含 1.9 的关节与发束控制。  
Start with a clean extraction of langcore-source_2.zip. Apply only the 1.10 patch. It includes the 1.9 joint and hair controls.

```sh
git apply --check /path/to/huanguang-1.10.patch
git apply /path/to/huanguang-1.10.patch
npm ci
npm run build
npm run dev
```

导入幻光 1.10.0。无论输入来源，渲染时都会将头部与躯干角度、身体位移及视线偏移归零。摄像机平移和缩放仍可用。  
Import Huanguang 1.10.0. The renderer neutralizes head and torso angles, body translation and gaze offsets for this rig across input modes. Camera pan and zoom remain available.

测试中双脚在 40 个采样姿势下保持固定。呼吸与布料物理仍可使上身轻微移动。  
Both shoes stayed fixed in 40 sampled poses. Breathing and cloth physics can still produce small upper-body movements.

## 1.9 与 1.8 对比 / Comparing 1.9 and 1.8

2026-12-15 · [幻光 1.9 完整补丁 / Huanguang 1.9 full patch](../studio-patch/huanguang-1.9.patch) · [AGPL-3.0-only](../studio-patch/AGPL-3.0.txt)

在用户提供的原始 langcore-source_2.zip 解压目录下运行以下命令，替换补丁路径。1.9 已包含此前的肩臂和衣摆改动，无需叠加旧补丁。  
From a fresh copy of the supplied Studio source, substitute the local patch path. The 1.9 patch includes the arm and jacket changes. Apply it once to clean source.

```sh
git apply --check /path/to/huanguang-1.9.patch
git apply /path/to/huanguang-1.9.patch
npm ci
npm run build
npm run dev
```

在本地 Studio 导入 `HGNICK/huanguang-live2d1.0`，选择手动模式，展开「身体」。两侧按角色自身左右区分。  
Import `HGNICK/huanguang-live2d1.0` in local Studio. Choose Manual and open Body. Left and right refer to the character’s own sides.

| 控制 / Control | 参数 / IDs | 范围 / Range | 默认 / Default |
| --- | --- | --- | --- |
| 肘部 / Elbows | `ParamHGElbowL`, `ParamHGElbowR` | −16° … +32° | 0° |
| 手腕 / Wrists | `ParamHGWristL`, `ParamHGWristR` | −20° … +20° | 0° |
| 头发整体摆幅 / Hair motion | `ParamHGHairMotion` | 0 … 1.5 | 1 |

肘部正值让前臂向内收，手腕正值让手向外转。头发设为 0 时仍然随头部转动，1 保留原摆幅。开启物理可平滑滑杆输入。  
Positive elbow values bring the forearm inward. Positive wrist values turn the hand outward. Hair at 0 follows the head without added spring motion. At 1 the original spring amplitudes are preserved. Enable physics to ease slider changes.

仅修改幻光 1.9 的可见控制项。若使用 OBS 参数传输，请让两端使用相同版本的补丁。  
The new sliders are scoped to Huanguang 1.9. Use matching patched versions on both ends for parameter streaming.

验证 / Checks · 442 tests passed, 3 skipped, 0 failed. 固定时钟逐个测试五个滑杆。Each joint affected only its side, and the hair slider affected all 12 locks. Across 40 scripted poses, sampled shoulder and wrist attachment points stayed aligned and the largest measured seam offset was under 0.23 model pixels.

## 1.8 与 1.7 对比 / Comparing 1.8 and 1.7

2026-12-15 · [幻光 1.8 完整补丁 / Huanguang 1.8 full patch](../studio-patch/huanguang-1.8.patch) · [AGPL-3.0-only](../studio-patch/AGPL-3.0.txt)

在未修改的 langcore-source_2.zip 源码上应用 1.8 补丁。请勿叠加 1.7 补丁。新增左右手臂独立的两级延迟，调整肩部、袖口与衣摆联动。  
Apply 1.8 to a fresh copy of the supplied Studio source. Use only one patch version. This revision adds two stages of follow-through per arm and couples shoulder lift, cuffs and jacket hems.

```sh
git apply --check /path/to/huanguang-1.8.patch
git apply /path/to/huanguang-1.8.patch
```

重新构建并载入幻光 1.8.0。线上仅导入角色包时仍使用标准物理。延迟数据仅在本地物理引擎和渲染器间共享，不通过 OBS 参数流传送。  
Rebuild Studio and load Huanguang 1.8.0. The hosted character import alone uses standard physics. Follow-through state is local to the physics engine and renderer and is excluded from the OBS parameter stream.

在 30、60 和 120 Hz 的单臂阶跃测试中，腕部延迟信号在 0.60–0.61 秒内降至 0.01 以下。重置或关闭物理会清除延迟。  
At 30, 60 and 120 Hz, the wrist offset signal fell below 0.01 within 0.60–0.61 s after a unit arm step. Resetting or disabling physics clears the offsets.

原始文件 / Original source SHA-256
- `src/engine/physics.ts` — `f3c6c419e13dcd11f8629996850d8d34a2c7f9b170b216fd0e56dcfe8ec7201c`
- `src/engine/webglRenderer.ts` — `ac618394e3303a9ffdaa31baa54dda74468531191e615a83ac634319f3b73c04`

## 标准版与补丁版 / Standard vs. patched

2026-12-15 · Huanguang 1.7.0 · [完整修改源码差异 / Full source diff](../studio-patch/huanguang.patch)

标准版使用原生肩轴和衣摆物理。幻光补丁增加肘部渐进弯曲、手腕跟随和抬臂时的衣摆牵引。动作由现有参数驱动，未增加独立肘部滑杆。  
The standard renderer uses its existing shoulder rotation and cloth response. The Huanguang patch adds gradual elbow flex, wrist follow-through and hem lift driven by the existing controls. There is no independent elbow slider.

补丁基于用户提供的 langcore-source_2.zip 内的 Studio 1.0.0。先在解压的 langcore-live2d-studio 根目录检查，再应用。将路径改为本地补丁位置。保留上游署名与许可。  
Based on the supplied Studio 1.0.0 source archive. Run these commands from the extracted Studio root, substituting the local patch path. Retain upstream notices and licenses.

```sh
git apply --check /path/to/huanguang.patch
git apply /path/to/huanguang.patch
```

Original file / 原文件 `src/engine/webglRenderer.ts` SHA-256  
`ac618394e3303a9ffdaa31baa54dda74468531191e615a83ac634319f3b73c04`

使用原项目的构建流程，加载本仓库的幻光 1.7.0。仅导入角色包不会更改线上渲染器。  
Rebuild Studio using its existing build process and load Huanguang 1.7.0. Importing the character package alone cannot modify the hosted renderer.

If hosting a modified Studio, keep its source download available with the modified files and build instructions. 如部署修改版，请保留源码下载入口并提供对应修改及构建说明。
