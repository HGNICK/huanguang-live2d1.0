# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

[主页 / Home](../README.md) · [全部版本与快照 / Version index and snapshots](versions.md) · [图示 / Artwork guides](design.md)

<a name="projection-audit-1-27"></a>

## 幻光 1.27 斜向转头测试对比 / Huanguang diagonal turn checks

[公开模型 / Public model 4dc9619](https://github.com/HGNICK/huanguang-live2d1.0/tree/4dc9619e8127b83b235ad9b66c42e1aa9f3053ce) · [测试环境 / Studio patch](../studio-patch/README.md)

本次仅更新测试代码与结果。正视时双眼仍需齐平，斜向转头则按九轴关键形态检查双眼高度差。动作测试采用渲染器实际使用的延迟角度。角色素材与绑定不变。

This update covers test code and results for the existing public rig. The neutral eye line stays level. On diagonal turns the 1.27 keys introduce a signed height difference of 3.5575 model units at full yaw and pitch. The motion check now uses the delayed angles actually rendered. The vertical travel limit is 13.10 units, covering the measured 13.072. No artwork or rig files change.

原先的单阈值把抗锯齿边缘的 31、22、26 误判为断层。现在红色通道差值超过 24 时识别虹膜主体，低于 10 或透明度不超过 64 时才判定为中断。漏色检测保持不变。

At an antialiased iris boundary the red-channel differences across three pixels were 31, 22 and 26. The previous single threshold classified the middle pixel as a gap. A core pixel still needs a difference above 24 and alpha above 64. The gap check now requires an intervening difference below 10 or alpha at most 64. The leakage rule is unchanged. The last eye CSV column reports vertical error after subtracting the expected projection.

| 检查 / Check | 公开模型实测 / Public rig result |
| --- | --- |
| 正视图层 / Visible layers | 111 responded, 109 deformed |
| 九轴 / Head positions | 9 passed |
| 发根 / Hair roots | 102 samples, zero measured drift |
| 眼部 / Blink and gaze | 21 cases, zero detected leaks or gaps, maximum residual 0.5466 px |
| 脚本动作 / Scripted motion | 144 frames at 24 fps |

使用带 1.27 补丁的 Studio 1.0.0、Node 24 和 Edge WebGL2 SwiftShader。在临时副本中运行以下命令，避免覆盖历史记录。  
Tested with patched Studio 1.0.0, Node 24 and Edge WebGL2 SwiftShader. Run in a scratch checkout to preserve previous CSV outputs.

~~~sh
node tools/audit.mjs "$STUDIO" --patched
node tools/preview.mjs "$STUDIO" "$OUT/motion"
~~~

<a name="ribbons-1-27"></a>

## 幻光 1.27 发束与面部透视对比 / Huanguang fringe and face perspective

2026-12-20 · [基线 / Baseline](https://github.com/HGNICK/huanguang-live2d1.0/tree/7ec6aa3d8a7458a3176972d9247bfd4ef062032d) · [前后对比 / Before and after](ribbons-1.27.webp) · [发束 / Strand data](ribbons-1.27.csv) · [转向 / Head motion](ribbon-turns-1.27.csv) · [表情 / Expressions](ribbon-gaze-1.27.csv)

幻光原有的 51 片头发包括三个固定底层、24 束主发和 24 片细束。通过两次图像 API 调用，先生成刘海分束图，再提取细束透明层。沿用已有的 RouteK 墨线和高光遮罩。自动对齐后将细束绑定到现有网格，保留外轮廓与发根。未在本次更新中调用 RouteK，未上传参考图。

Two image API passes on Huanguang’s fringe produced the [cel layer](../characters/huanguang/source/fringe-cel-1.27.png) and [isolated strands](../characters/huanguang/source/fringe-ribbons-1.27.png). The [registration tool](../tools/strand-projection-1.27.mjs) fits one transparent layer across the fringe. It also reuses six saved RouteK ink and highlight maps. No new RouteK calls or manual cuts were made. The rig retains 3 fixed bases, 24 primary locks and 24 separately moving fine meshes. No reference pack or capture frames are included.

24 组细束中，透明度达到 128 的纹理像素合计由 42,743 增至 51,771。透明区域边界不变。正面五官、眼周柔影、衣装和素体保持原样。侧转时鼻尖先于嘴唇，下巴稍后。斜向转头时眼线随俯仰变化。

Across all 24 fine meshes the number of texels with alpha at least 128 rose from 42,743 to 51,771. Each pair kept the same nonzero coverage at rest, with a maximum composite alpha difference below 0.48 out of 255. Face and outfit textures are unchanged. At 30° yaw and zero pitch the far eye measures 18.33 model units versus 28.45 for the near eye. The eye line tilts with combined yaw and pitch. At neutral the grids retain the original positions.

在应用 1.27 补丁的 Studio 中完成 15 个头位与 8 组表情渲染。测试通过 477 项，跳过 3 项。预检同步更新耳机归档状态、版本号和眼部高光跟随范围。  
The supplied Studio with its 1.27 patch rendered 15 head poses and 8 expression and gaze cases. Its test suite passed 477 checks and skipped 3. Preflight now checks the archived headset, 1.27 version and separate catchlight travel.

### 左右对称与在线预览 / Symmetry and preview

[对称检查 / Paired bindings](mirror-1.27.csv) · [正视角色 / Character only](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual&zoom=1.85&panY=-0.85)

校正外侧刘海相差一个模型单位的轴心与发根。后发、侧发和外侧刘海共 18 对网格的发根、轴心和摆幅左右匹配。保留中间刘海的不对称分缝。预览分支只包含正视角色及其所需素材和署名，主分支保留完整项目。

The two outer fringe pivots and roots each moved half a unit per axis to remove the mismatch. Eighteen mirrored mesh pairs now have equal motion gains and mirrored pivots and roots. The central sweep remains asymmetric. Across 416 hair rows wider than a quarter of the texture at half opacity, median absolute midpoint drift was zero and the maximum was 3 units on a 1,000-unit canvas. Seven pairs of eye layers have matched pivots and sizes. The character-only branch serves a single 111-part rig, with no hidden mannequin parts, secondary packs, camera or plugins.

### 复测 / Reproduction

Use a fresh copy, Node 24, sharp, esbuild, Playwright and the [patched Studio](../studio-patch/README.md). BASE points to the baseline checkout, STUDIO to the patched source and OUT to a scratch directory. Run from the project root.

~~~sh
node tools/strand-projection-1.27.mjs "$BASE"
node tools/mirror-1.27.mjs
python3 preflight.py
node tools/turns.mjs "$STUDIO" "$OUT/turns"
node logs/tests/detail.mjs "$STUDIO" "$OUT/gaze"
node logs/tests/ribbons-1.27.mjs "$BASE" "$OUT/turns" "$OUT/gaze"
node logs/tests/capture-1.27.mjs "$STUDIO"
~~~

<a name="detail-1-27"></a>

## 幻光 1.27 柔影与面捕对比 / Huanguang 1.27 shading and capture

2026-12-20 · [上一版 / Previous revision](https://github.com/HGNICK/huanguang-live2d1.0/tree/44a7a3d13b70782f819299c0eea6ceeda16fe5b0) · [动作预览 / Scripted motion](detail-motion-1.27.mp4) · [柔影开关 / Shading off and on](shading-1.27.webp) · [逐帧数据 / Frame measurements](detail-motion-1.27.csv)

![幻光刘海与眼周柔影对比 / Huanguang fringe and eye shading](shading-1.27.webp)

### 幻光画面 / Artwork

恢复刘海下方、上眼睑和外眼角的柔影。新增的柔影层在五官下方，裁剪到脸底，素体关闭此层。保留 51 片发束的轮廓及关节。耳机只存档。正视模型共 128 片，其中 111 片启用，素体启用 17 片。

Routek Nano Banana 3 separated the fringe shadow and the soft washes around the eyes. Both use the same portrait coordinates. After softening their edges, we combined them on one editable layer, `face_soft_shade`, at 57% opacity. It follows the face, clips to the skin and sits behind the features. The mannequin keeps the layer off. The original lash strokes, eyelid creases and iris textures are intact.

We checked the [deployed LangCore Studio](https://langcore-live2d-studio.togetherconsider.workers.dev/) and the [语核酱 rig](https://langcore-live2d-studio.togetherconsider.workers.dev/model/rig.json) by Misakago. Huanguang now uses the dedicated main reflection role for each eye. The reflections follow gaze with slightly less travel than the irises. A narrower, lighter nose mark and a slightly wider lip line help the face read at capture size.

The API separated dark lines and shine from Huanguang’s own rear, side and fringe paintings in that order. We used the six alpha maps to refine 94,754 visible texels across 51 meshes. Every alpha byte, grip and pivot matches the prior revision. The long side tips have 16% more motion, rear locks 6% more and fringe 4% less. The shared crown stays fixed. No reference artwork or capture frames ship with the project.

### 幻光面捕 / Capture

![幻光面捕对比 / Huanguang expression comparison](detail-1.27.webp)

短暂的左右眼开合偏差会触发误眨眼。补丁将模糊输入短暂联动，保留明确的单眼眨眼，普通闭眼期间暂时保持视线。网页可直接查看柔影、眼部高光和发束。面捕时间滤波需要本地 Studio 补丁。

We saw uneven eyelid closure in the capture. The [local Studio patch](../studio-patch/huanguang-1.27.patch) links ambiguous differences for 65 ms, then eases into a sustained wink over 80 ms. Clear winks respond immediately. A short blink holds the last gaze for up to 150 ms. Loss of tracking and source changes clear that hold. The right column uses synthetic inputs to show the effect. The hosted viewer imports the artwork and rig. It does not install the local capture filter.

### 验证 / Verification

- [Eight paired renders](detail-shade-1.27.csv) cover neutral, a speaking turn, unequal lids, a wink, closed eyes, half-open eyes and two extreme gaze directions. The shading changes stayed in the face region. In the neutral frame the wash was visible beneath the fringe and on both sides of the eye line.
- [Expression measurements](detail-poses-1.27.csv) show a matched 0.45 aperture on the ambiguous sample, an independent 0.04 / 1.00 wink and a fully closed 0 / 0 blink. The neck stayed at X = 500.
- [Camera tests](tests/capture-1.27.mjs) passed at 21, 24, 30, 60 and 120 Hz. All 35 Huanguang tests passed on a clean patched Studio build. The [eye masks](detail-eyes-1.27.csv) passed all 21 isolated iris tests. The [hair tests](detail-locks-1.27.csv) recorded zero root separation in 102 samples. These isolated checks ran before the final wash was enabled.
- [Player measurements](detail-turns-1.27.csv) cover the 15 head positions on banana-live2d-player 0.8.0. The four-second motion preview uses the patched Studio renderer with scripted input. No private media is included.

### 复现 / Reproduction

Use the dependencies and clean Studio setup from the [patch instructions](../studio-patch/README.md). Set BASE to a checkout of the previous revision above, STUDIO to the supplied source with this patch, OLD to the previously patched source and OUT to an external temporary directory. Run in the current checkout. The active art and rig already include the changes.

```sh
node logs/tests/capture-1.27.mjs "$STUDIO"
node logs/tests/detail.mjs "$OLD" "$OUT/old" "$BASE"
node logs/tests/detail.mjs "$STUDIO" "$OUT/off" . --no-shade
node logs/tests/detail.mjs "$STUDIO" "$OUT/on" .
node logs/tests/shade-1.27.mjs "$BASE" "$OUT/old" "$OUT/off" "$OUT/on"
node tools/preview.mjs "$STUDIO" "$OUT/frames" --portrait
```

For an offline rebuild use a disposable checkout with the previous revision’s manifests and coordinate grid. Keep the current tools, shading texture and six ink and shine maps. Run `node tools/strand-detail-1.27.mjs --apply "$BASE"`, then `node tools/face-detail-1.27.mjs` and `node tools/soft-shade-1.27.mjs --bind`. The API generation modes are optional, require a private ROUTEK_API_KEY and write only to new review directories. The shading request accepts the reviewed portrait and original API eye guide by checksum. Raw responses stay outside Git.

<a name="head-1-27"></a>

## 幻光 1.27 头部转向对比 / Huanguang 1.27 head turns

2026-12-20 · [1.27.0 基线 / Restored baseline](https://github.com/HGNICK/huanguang-live2d1.0/tree/98a49285cbd8f7024321f4237e92308194ac9030) · [Studio](head-studio-1.27.csv) · [Player 0.8.0](head-player-1.27.csv) · [测试 / Checks](tests/head-1.27.mjs)

![幻光原版与调整后的头部转向 / Original and adjusted turns](head-1.27.webp)

保留 1.27 正视原画、眼睛与全部 51 片头发。Routek Nano Banana 3 将幻光正视图分成外围、脸底、眉、眼、鼻口五层，用于校准。侧转时鼻尖先于嘴唇，下巴稍后，远眼收窄。耳机三份 PNG 只作存档，正视与素体均未绑定耳机。

Routek Nano Banana 3 separated the [Huanguang render](head-front-1.27.png) into the outer layer, face, brows, eyes and nose with lips. The [registration measurements](head-registration-1.27.json) guide the turn. The sprites and all 51 hair meshes are unchanged. The measured eye-to-chin distance is 66.83 canvas units over a 68.4-unit eye span. The resulting chin height is 0.97705.

The nose now leads the lips and the chin follows. At +30° yaw, Studio puts these three landmarks at X = 536.15, 533.31 and 530.19. [Originally](turns-1.27.csv) they were at 532.44, 532.81 and 532.54. The far eye measures 19.40 units across a 28-unit probe. The near eye measures 28.39. The two engines agree on direction but differ slightly in travel.

The [hosted Studio](https://langcore-live2d-studio.togetherconsider.workers.dev/) uses group and part grids. The [upstream player integration](https://github.com/Misakago/langcore-live2d-studio/tree/111835d33f718d6caca733e8ec3a12bee6b5366a) uses top-level deformers. Both are generated from one set of poses. We adapted the [P2 segmentation process](https://github.com/Misakago/langcore-live2d-studio/blob/111835d33f718d6caca733e8ec3a12bee6b5366a/scripts/nb3-batch-split/README.en.md) and [face projection guidance](https://github.com/Misakago/langcore-live2d-studio/blob/111835d33f718d6caca733e8ec3a12bee6b5366a/docs/FACE_TURN.en.md) from Misakago/langcore-live2d-studio, including [BEIzzI-awa’s work](https://github.com/Misakago/langcore-live2d-studio/pull/253). The facial grids carry the extra depth. Applying the global parallax to all three hair planes opened a gap at the crown in a trial, so the shared 1.27 hair grid remains unchanged.

### 幻光验证 / Huanguang checks

- 15 poses per renderer passed in local Chromium WebGL2. Left and right turns mirror each other, the neck stays at X = 500 and the eye line remains level. The supplied Studio with the 1.27 patch reproduced the original front frame pixel for pixel.
- The [layer audit](head-layers-1.27.csv) found 110 visible parts and 108 moving parts. All 21 [blink and gaze checks](head-eyes-1.27.csv) passed with zero iris leaks or mask holes. The [nine camera positions](head-camera-1.27.csv) passed the level-eye and return checks. [Hair roots](locks-1.27-patched.csv), [joints](joints-1.27.csv) and [torso](torso-1.27-patched.csv) reproduced their previous measurements.
- Both manifests contain 127 parts. The default uses 110 and the mannequin uses 17. In six single-elbow trials across the mannequin, outfit and overlay, the driven wrist traveled 100.57 units, with zero measured movement at the opposite wrist and zero measured glove offset.
- The [original](../characters/huanguang/parts/headphones.png), [runtime](../characters/huanguang/parts/runtime/headphones.png) and [fitted](../characters/huanguang/parts/detail/headphones-fit.png) headphones are archived outside both layer lists, binding grids and deformers.

### 复现 / Reproduction

Use Node 24, sharp, Playwright Chromium and esbuild. Set STUDIO to the [patched supplied source](../studio-patch/README.md), PLAYER to the banana-live2d-player 0.8.0 dist/index.js file, BASE to the restored snapshot above and OUT to a temporary directory. Run from the project root. The checked-in measurements allow an offline rebuild.

```sh
node tools/fit-head-1.27.mjs
node tools/turns.mjs "$STUDIO" "$OUT/before" "$BASE"
node tools/turns.mjs "$STUDIO" "$OUT/studio" .
node tools/turns.mjs "$STUDIO" "$OUT/player" . "$PLAYER"
node logs/tests/head-1.27.mjs "$BASE" "$OUT/before" "$OUT/studio" "$OUT/player"
```

For a new API measurement, provide ROUTEK_API_KEY privately and run `node tools/segment-head-1.27.mjs --generate logs/head-front-1.27.png "$OUT/layers"`. Use a new external directory. Use `--replay` on the same directory to repeat the measurements offline. Inspect all five outputs and compare the printed JSON with the recorded bounds before replacing any registration data. Never commit raw API responses or credentials.

<a name="v1-27-0"></a>

## 幻光 1.27 与 1.26 发束对比 / Huanguang hair in 1.27 vs. 1.26

2026-12-19 · [1.26.0 基线 / Baseline](https://github.com/HGNICK/huanguang-live2d1.0/tree/eafbd9cfe2f442aea4526ac21a6b964216d504e7) · [十五个头位 / Fifteen poses](hair-turns-1.27.webp) · [逐片检查 / Mesh checks](hair-1.27.csv)

[六秒动作 / Six seconds of scripted motion](motion-1.27.mp4) · [逐帧测量 / Frame measurements](motion-1.27.csv) · [头位数据 / Pose measurements](turns-1.27.csv)

![幻光正视发束对比 / Front hair comparison](hair-1.27.webp)

使用 Routek Nano Banana 3 将幻光头发分为三组，再依次生成后发、两侧鬓发和发顶刘海。保留银粉配色，细化侧发的粉色渐变、刘海高光和发束内的细线。
Routek Nano Banana 3 separated the hair using the existing rig as a guide. Three successive calls painted the [rear](../characters/huanguang/source/back-1.27.png), [temples](../characters/huanguang/source/side-1.27.png) and [crown with fringe](../characters/huanguang/source/bangs-1.27.png). Each PNG is registered at the rig’s 640 × 600 texture resolution.

每组对应原有的十七个网格。仅按 UV 坐标更新颜色，不手动切层。新增的发丝细节随所属网格运动。
Each generated section supplies color to 17 existing meshes. The [mapping tool](../tools/apply-hair-1.27.mjs) preserves every alpha value and blends the original paint back in where API coverage fades. New painted lines move with their parent meshes. The rig retains three fixed bases, 24 locks and 24 companion filaments.

### 幻光本地检查 / Local Huanguang checks

- 两套绑定均保留 128 个部件。除版本号外，绑定数据完全相同。所有非头发贴图保持原样。
  Both 128-part manifests match the baseline except for the version. All non-hair textures match byte for byte.
- 51 个网格共 338,001 个像素改变颜色，透明度变化为零。
  Across the 51 textures, 338,001 nontransparent pixels changed RGB. Zero alpha values changed.
- 在同一补丁版 Studio 中对照十五个头位。颈部、虹膜、鼻、嘴、下巴坐标和眼宽记录一致。
  The same local patched Studio produced identical landmark and eye-width measurements for all 15 poses. No hosted import or VTS session was used for this release.
- 在 1.27 补丁中启用关节、正视与延迟控制。双向测试中，48 片发束移动，三片底层固定，发根偏差为零。
  The 1.27 Studio patch recognizes the new version for joint control, upright posture and hair delay. Both sway directions matched the 1.26 [lock measurements](locks-1.27-patched.csv) exactly. All 48 moving pieces responded, three bases stayed fixed and measured root separation was zero. The [visibility check](layers-1.27-front-patched.csv) detected all 110 enabled layers.
- 素体与双肘测试结果与 1.26 一致。强制显示素体和服装时仍有 46 个轮廓像素露出。默认着装状态下隐藏素体。
  The mannequin render and [elbow measurements](joints-1.27.csv) match 1.26. The forced overlap test still shows 46 exposed pixels at 800 × 1224. The default dressed preset hides the mannequin.
- Studio 构建成功，477 项通过，3 项跳过。
  Studio built successfully. 477 tests passed and three were skipped.

复测使用 1.26.0 仓库副本和 1.27 版 [Studio 补丁](../studio-patch/README.md)。
Use the 1.26.0 checkout as BASE and the 1.27-patched Studio directory as STUDIO. Run from the project root with the existing Node 24, Sharp, esbuild, Chromium and Playwright setup.

```sh
node tools/turns.mjs "$STUDIO" before "$BASE"
node tools/turns.mjs "$STUDIO" after
node logs/tests/hair-1.27.mjs before after "$BASE"
node tools/audit.mjs "$STUDIO" --patched
node tools/preview.mjs "$STUDIO" frames
```

### 幻光发色与分层复测 / Reproduce the Huanguang hair pass

已保存的三张贴图足以离线重建此次发色。下列命令会在当前工作副本中更新 51 张运行时贴图，使用独立的 1.26.0 副本作为输入。
Rebuild the 51 runtime textures offline with the three saved paints. This command writes into the current checkout. Supply the separate 1.26.0 baseline as its input.

```sh
node tools/apply-hair-1.27.mjs "$BASE"
```

如需重新生成，先用 `--prepare` 检查输入。只有 `--generate` 会发送请求。密钥通过环境变量提供，私有文件及生成目录保留在仓库外。
For a fresh pass, use the [generator](../tools/generate-hair-1.27.mjs) with a new output directory outside the repository. The [prompts](../tools/hair-prompts-1.27.json) use the three published hair groups only.

- `--prepare` composites the four reference PNGs locally.
- `--generate` reads `ROUTEK_API_KEY` from the environment and makes four billable calls in sequence. It stops on a failed response. Inspect the new layers before replacing any saved paint.
- `--replay CACHE` reads saved responses offline. Replay reproduced all three release PNGs byte for byte. A fresh generation may differ.

<a name="v1-26-0"></a>

## 幻光 1.26 与 1.25 对比 / Huanguang 1.26 vs. 1.25

2026-12-19 · [1.25 基线 / Baseline](https://github.com/HGNICK/huanguang-live2d1.0/tree/5fcae00982eff7cd8a275ef58c83127484fc2b9c) · [补丁 / Patch](../studio-patch/huanguang-1.26.patch)

[六秒模拟动作 / Six-second motion preview](motion-1.26.mp4) · [逐帧数据 / Frame data](motion-1.26.csv) · [1.26.0 快照 / Snapshot](https://github.com/HGNICK/huanguang-live2d1.0/tree/59089cb1a16ec5962463db4487dc0fe783fe087e)

在线页面可选择正视和素体，测试浏览器无法启动 WebGL 2。以下图像与视频均来自本地补丁版，未使用私人录像帧。  
Hosted Studio listed Front and Mannequin and accepted both selections. The cloud browser could not initialize WebGL 2 even for the built-in character. The previews below use the supplied Studio renderer locally. The motion clip contains scripted input only.

### 素体与服装 / Mannequin and clothing

![素体与默认服装 / Mannequin and clothing](base-1.26.webp)

素体共十七片，头、颈、胸廓、腰、骨盆及两侧上臂、前臂、手、大腿、小腿、脚。默认显示原服装，素体预设只切换可见性。  
The 17 independently drawn pieces cover the blank head, neck, thorax, waist, pelvis and six pieces per side. The [base preset](../characters/huanguang/rig-base.json) changes only visibility. Both rigs use the [same coordinates](../characters/huanguang/xy-grid.json).

原图颈部与兜帽、内衬混合，手脚各处也带有服饰。原图完整保留在着装层。  
The original body_inner includes neck, hood and jacket lining. The short sleeve and fold occupy arm textures. Glove fabric shares the hand artwork with fingertips. Shorts hems, stockings and bands occur on leg meshes. All mixed art stays in the dressed set. To fit the 128-part import limit, 42 detail slots were recovered by combining adjacent pieces with identical transforms. The individual source textures remain in parts/detail. Those trims now share runtime visibility with their parent.

![左右肘 / Independent elbow test](elbows-1.26.webp)

- [关节 / Joints](joints-1.26.csv) · 28° 单肘测试，另一只手腕位移为零。A 28° bend moved the driven wrist 100.57 model units. The idle wrist stayed fixed and the glove and base wrist coincided on both sides. The dedicated base pack matched isolated base pixels.
- [袖口 / Sleeves](sleeves-1.26.csv) · 六组无遮挡。All six overlap checks passed. At 800 × 1224, the dressed body below row 240 differed from 1.25 by 0.106 per RGBA channel on average over the union of nontransparent pixels. Forcing all base pieces on exposed 46 pixels at rest (combined alpha above 128, outfit alpha below 32). The default hides the base to prevent edge bleed.

### 细发与五官 / Filaments and face

![表情对照 / Expression comparison](face-1.26.webp)

前、中、后发各一片底层、八束主发和八束细发。每组共用弹簧，发根固定。鼻尖从脸部独立出来，调整虹膜反光、瞳孔和圆唇开口。  
Each of 24 moving locks now has a separately masked edge strand sharing its root and spring. Finer painted lines within these 48 moving pieces still share a mesh. Three stationary bases bring the total to 51. The patch shares each pair’s delay and adds a bounded response on reversal. The nose now has its own face-clipped mesh. A dark pupil, lower iris reflection and small four-point catchlight preserve the blue anime eyes. The rounded mouth is wider, with softer teeth and lip opacity.

- [发束 / Stock](locks-1.26.csv) · [补丁 / Patched](locks-1.26-patched.csv) · 102 measurements per renderer across both input signs. All grip errors below 0.005 model units.
- [眼睛 / Stock](eyes-1.26.csv) · [补丁 / Patched](eyes-1.26-patched.csv) · 21 aperture and gaze combinations per renderer, zero iris leaks and holes.
- [图层 / Stock](layers-1.26-front.csv) · [补丁 / Patched](layers-1.26-front-patched.csv) · 110 visible layers responded to individual visibility checks. [躯干 / Stock torso](torso-1.26.csv) · [补丁 / Patched](torso-1.26-patched.csv)

### 九轴与回中 / Nine poses and recentering

![九轴 / Nine poses](turns-1.26.webp)

取消对角转头时附加的眼线倾斜，缓和远眼压缩。补丁保留独立肘部和直立姿势，降低面捕转向速度上限。  
The diagonal grid no longer adds roll. The far eye compresses less during yaw. The local camera limits yaw/pitch to 23°/19° with maximum speeds of 99°/s and 84°/s. The Front camera preset holds roll and torso drift at zero. The front artwork supports partial turns.

[原版九点 / Stock](camera-1.26.csv) · [补丁九点 / Patched](camera-1.26-patched.csv) · [十五个头位 / 15 poses](turns-1.26.csv). Neck X stayed at 500. Both iris centers stayed level at all nine endpoints. The local Studio build passed 477 tests, skipped three and built successfully. These measurements use scripted WebGL input. The private capture informed the visual review only. Live tracking and VTS remain unverified.

### 复现 / Reproduce

Use the [Studio instructions](../studio-patch/README.md) and run from this repository with Node 24, Sharp 0.35.6, esbuild, Playwright, Chromium, Python 3 and Pillow. OLD points to the baseline character repository, STOCK and STUDIO to clean and patched extractions of the supplied archive.

```sh
node tools/audit.mjs "$STOCK"
node tools/audit.mjs "$STUDIO" --patched
python preflight.py
node logs/tests/render.mjs "$STUDIO" /tmp/old "$OLD"
node logs/tests/render.mjs "$STUDIO" /tmp/new
node logs/tests/check-poses.mjs /tmp/new /tmp/old
node tools/turns.mjs "$STUDIO" /tmp/turns
node tools/sleeves.mjs "$STUDIO" /tmp/sleeves
node logs/tests/plates.mjs /tmp/old /tmp/new /tmp/turns
node tools/preview.mjs "$STUDIO" /tmp/frames
ffmpeg -framerate 24 -i /tmp/frames/%03d.png -pix_fmt yuv420p -c:v libx264 -crf 20 -movflags +faststart logs/motion-1.26.mp4
```

<a name="v1-25-0"></a>

## 幻光 1.25 与 1.24 对比 / Huanguang 1.25 vs. 1.24

[版本索引 / All versions](versions.md) · [ce482cd](https://github.com/HGNICK/huanguang-live2d1.0/tree/ce482cde20c7ec314c7f140c54c9e56c1318d232)

2026-12-19 · [1.24 基线 / Baseline](https://github.com/HGNICK/huanguang-live2d1.0/blob/9acf1d3ec547022bd6a9ececb5409b4ca1bfd48e/README.md) · [复现 / Reproduce](../studio-patch/README.md)

新录像约 0.9 秒可见翻领挡住卷边与两侧翘发。约 6.2–7.0 秒快速反向时，双眼连线随头部明显侧倾。  
The new 28.86 s capture shows the lapel cutting across the sleeve and sideways tufts around 0.9 s. During the reversal around 6.2–7.0 s the apparent eye line swung from roughly −15° to +16°. Those estimates come from iris positions in the recorded image. Live roll is a separate input from yaw and pitch. The front-follow preset holds roll at zero. Recordings remain private.

| 对比 / Comparison | 检查 / Findings |
| --- | --- |
| [发顶 / Crown](crown-1.25.csv) · [图 / Views](hair-1.25.webp) | 正面发顶至眼线 313.29 → 286.29 像素。The neutral crown moved down 27 pixels on the 720 px render. Eye anchors stayed fixed between versions. The matte-color columns also count similar pale highlights and are only a diagnostic. |
| [十五个头位 / Turns](turns-1.25.csv) · [图 / Views](turns-1.25.webp) | 两版 Studio 结果一致，颈根 X = 500。The 15 pose tables from stock and patched Studio matched to four decimals. The input range represents stylized partial turns. |
| [袖口 / Cuffs](sleeves-1.25.webp) · [1.24](sleeves-1.24.csv) · [1.25](sleeves-1.25.csv) · [补丁 / Patch](sleeves-1.25-patched.csv) | 静止时被遮挡的袖子采样从 1,995 降到 0。At rest, 471 right and 1,524 left sleeve pixels differed from the unobstructed sleeves in 1.24. Neither 1.25 build had a mismatch in any of six renders. |
| [发根 / Roots](locks-1.25.csv) · [补丁 / Patch](locks-1.25-patched.csv) | 两个方向检查发根和末端。Both directions tested across 27 meshes. Three bases stay fixed and 24 locks move. |
| [眼睛 / Eyes](eyes-1.25.csv) · [躯干 / Torso](torso-1.25.csv) · [羽化 / Skin](seams-1.25.csv) | 复查眼部遮罩、上衣跟随与两侧羽化。Retested iris clipping, garment travel and both six-pixel skin transitions. |

袖口测试使用深浅两种背景，分别静止和左右抬臂。独立绘制袖子与外套，限定袖子透明度至少 254、外套至少 220 的重合区，任意颜色通道差超过 3 判定为遮挡。  
The sleeve check compares the isolated sleeves to the full render at rest and on each arm raise against two backgrounds. It counts pixels with sleeve alpha at least 254 and jacket alpha at least 220. A difference above three in any RGB channel flags an obstruction.

两个渲染器中逐一隐藏 127 个启用部件，画面均有变化。原版 127 片变形，补丁版 117 片变形，10 片鞋部保持固定。两版各 21 组眼部测试均无漏色或空洞。  
In both renderers, hiding each of the 127 enabled layers changed the image. All 127 deformed in stock Studio. The patch deformed 117 and kept ten shoe meshes planted. Neither renderer showed leaks or holes in the 21 eye tests.

[原版绑定 / Stock layers](layers-1.25-front.csv) · [补丁绑定 / Patched layers](layers-1.25-front-patched.csv) · [逐帧数据 / Frames](motion-1.25.csv) · [模拟视频 / Motion](motion-1.25.mp4)

本地 WebGL 测试与模拟输入。未验证真实摄像头或 VTS。  
The local renderer used simulated input. These checks do not validate a live camera or VTS.

<a name="v1-24-0"></a>

## 幻光 1.24 与 1.23 对比 / Huanguang 1.24 vs. 1.23 (archive)

[版本索引 / All versions](versions.md) · [9acf1d3](https://github.com/HGNICK/huanguang-live2d1.0/tree/9acf1d3ec547022bd6a9ececb5409b4ca1bfd48e) · [图文对比 / Overview](overview-1.22-1.24.md#overview-1-24)

2026-12-19 · [分层 / Layers](../characters/huanguang/parts/README.md) · [复现 / Reproduce](../studio-patch/README.md)

对照两次面捕录像。较新录像约 3.0 秒出现翻领缺口，5.15 秒双眼连线偏斜，11.2 秒闭眼时仍有蓝边。录像与参考图未公开。  
Both captures showed roll. In the newer recording the lapel had a notch around 3.0 s, the eyes tilted around 5.15 s and a blue sliver persisted near closure around 11.2 s. These are observations from video, without tracking telemetry. Recordings remain private.

| 检查 / Check | 结果 / Result |
| --- | --- |
| [眼睑 / Eyes](eyes-1.24.csv) · [补丁 / Patched](eyes-1.24-patched.csv) | 七档开度 × 三个视向，无漏色或空洞。21 poses per build, no detected leaks or holes, no visible iris at full closure. |
| [姿态 / Poses](camera-1.24.csv) · [补丁 / Patched](camera-1.24-patched.csv) | 颈部 X = 500，单轴双眼等高，对角差小于 0.85。The neck stayed at X = 500. Pure turns and nods kept both eyes level. Combined yaw and pitch produced less than 0.85 model unit of vertical separation. |
| [羽化 / Feather](seams-1.24.csv) | 上缘 752 个半透明像素，原图色差为零。Across 60 columns per side, 752 upper and 797 lower partial-alpha samples. Upper RGB and composite deltas were zero against the aligned source. Neither panel changed at 50% coverage. |
| [1.23](coverage-1.23.csv) · [1.24](coverage-1.24.csv) · [补丁 / Patched](coverage-1.24-patched.csv) | 静止时内衬低于 245 的像素从 1986 降为 0。At rest, lining pixels below alpha 245 fell from 1,986 to zero. Skin, lapels and lining reached minimum alpha 255 inside the tested windows across six renders in both current builds. |
| [绑定 / Stock](layers-1.24-front.csv) · [补丁 / Patched](layers-1.24-front-patched.csv) | 128 片，启用 127 片。127 visible meshes deformed in stock. The patch moved 117 and planted 10 shoe meshes. The headset remains hidden. |

**九点与中间姿态 / Key poses and intermediate turns**

[渲染图 / Rendered views](turns-1.24.webp) · [十五组坐标 / Fifteen poses](turns-1.24.csv)

三排对应抬头、平视、低头。每排正面、斜侧、最大转向各一次，补测反方向。固定颈根，脸部、下颌及头发分别变形，斜向转动额外修正眼线。  
The diagram supplied the three elevations and three yaw magnitudes. The four diagonal keys include pitch-dependent foreshortening. The two intermediate turns per row test interpolation. Hair and jaw follow different curves over a stationary neck.

- 平视时远眼采样宽度从 28 缩至 23.36 和 18.72。The level far-eye sample span fell from 28 to 23.36 to 18.72 units. The near span remained within 0.06 of 28.
- 正视时从抬头到低头，嘴到下巴的距离从 30.64 变为 23.06 和 16.87。The frontal mouth-to-chin distance measured 30.64, 23.06 and 16.87 units from top to bottom.
- 鼻、嘴、下巴的采样点横向差小于 0.5。Nose, mouth and chin samples stayed within 0.5 unit horizontally. The stock and patched coordinate tables matched to four decimal places.
- 单一正视图的侧转有范围限制。The widest pose is a stylized partial turn. Pitch changes the visible lower jaw using the existing art.

[眼部六态 / Eyelids](eyes-1.24.webp) · [明暗背景 / Jacket](skin-1.24.webp) · [躯干 / Torso](torso-1.24-patched.csv) · [发束 / Hair](locks-1.24-patched.csv) · [动画 / Motion](motion-1.24.mp4) · [逐帧数值 / Frames](motion-1.24.csv)

本地 WebGL 模拟测试覆盖指定姿势与区域。仍需实机面捕及 VTS 验证。  
The six-second clip shows 144 simulated frames at 24 fps. These local WebGL checks cover the listed poses and regions. Live camera tracking and VTS remain unverified.

<a name="v1-23-0"></a>

## 幻光 1.23 与 1.22 对比 / Huanguang 1.23 vs. 1.22 (archive)

[版本索引 / All versions](versions.md) · [4f8250b](https://github.com/HGNICK/huanguang-live2d1.0/tree/4f8250baea7e2cfaa1a3e679d0683d1c39fd5faf) · [图文对比 / Overview](overview-1.22-1.24.md#overview-1-23)

2026-12-18 · [1.22 基线 / Baseline](https://github.com/HGNICK/huanguang-live2d1.0/tree/57d7c3bbfc250e2209e144926bc15e1dc897f70f) · [部件与署名 / Parts and sources](../characters/huanguang/parts/README.md) · [上游移植与补丁 / Upstream credits and patch](../studio-patch/README.md)

- 将幻光的领口与内衬、腰腹、左右圆片、上衣、短裤分为六片。两肩和肘部向遮挡区延伸。圆片按原始分辨率保留，贴图顶端为颈部固定点预留透明区。  
  Split the combined torso into six meshes and continued the arm art under the jacket and cuffs. Both fitted panels retain their native-resolution masks. Transparent padding places their grips on the original neck anchor.
- 中发与后发都拆为一片底层和八束，发根固定，按发束控制回弹。耳部由中发遮挡，耳机仍关闭。  
  Split each of the middle and rear rows into one base and eight locks. The temple locks cover the ears. The headset stays off.
- 参考面捕中的偏转和单眼眨动，替换分离的瞳孔与虹膜，令上下眼睑共用开口。保留有意的单眼闭合。  
  Reviewed off-axis tracking and asymmetric blinks in the supplied capture. Joined pupil and iris, matched both eye openings and retained deliberate winks.

### 静态与动态边缘对比 / Bind pose vs. motion

[六像素羽化数据 / Feather measurements](seams-1.23.csv) · [黑白背景 / Background comparison](skin-1.23.webp) · [躯干拆分图 / Torso map](../characters/huanguang/reference/torso-xy.webp)

左右各检查 60 列。752 个半透明取样点与原始皮肤的最大 RGB 通道差为 0。对比 API 图和透明圆片的半透明阈值轮廓，差异为 0 像素。数据对应原始分辨率。  
At bind resolution the six-pixel cut follows the normal to the neckline. All 752 partial-alpha pixels across 120 columns matched the underlying skin exactly on black, gray and white. The 50% coverage masks of both cutouts matched the API atlas pixel for pixel. These comparisons concern the new cuts. The original painted neckline and folds remain visible.

![上下两行分别为深色和浅色背景，左右为相反输入 / Dark and light backgrounds at both extremes and neutral](skin-1.23.webp)

### 提供的原版与幻光补丁对比 / Supplied Studio vs. patched Studio

| 检查 / Local WebGL 2 test | 原版 / Stock | 补丁 / Patched |
| --- | --- | --- |
| 逐层隐藏 / Per-layer removal | [127 改变画面 / 127 visible](layers-1.23-front.csv) | [115 变形，12 固定鞋部 / 115 deformed, 12 planted](layers-1.23-front-patched.csv) |
| 九轴与回中 / Nine poses and return | [坐标 / Grid](camera-1.23.csv) | [坐标 / Grid](camera-1.23-patched.csv) |
| 眨眼和视线 / Blinks and gaze | [15 组 / 15 states](eyes-1.23.csv) | [15 组 / 15 states](eyes-1.23-patched.csv) |
| 三组头发 / Hair | [发根与发梢 / Travel](locks-1.23.csv) | [发根与发梢 / Travel](locks-1.23-patched.csv) |
| 躯干与衣物 / Chest isolation | [位移 / Offsets](torso-1.23.csv) | [位移 / Offsets](torso-1.23-patched.csv) |

正视预设下九个姿势的颈部 X 均为 500，虹膜轴心等高。15 组瞳孔遮罩测试未发现漏出或内部孔洞。单独驱动支撑片时，上衣与对应圆片的位移差小于 0.05 模型单位，颈部、腰腹和短裤参考点不动。  
All nine Front poses kept the neck at X = 500 and the iris pivots level. All 15 mask combinations showed zero leaks and internal gaps. Pixel coverage can vary by a fraction of a pixel when the gaze reaches its limits. The shirt and each fitted disc differed by less than 0.05 model units in the chest-only sweep. The neck, waist and shorts stayed fixed.

[眼部近景 / Eyes](eyes-1.23.webp) · [6 秒模拟视频 / Six-second simulation](motion-1.23.mp4) · [144 帧数据 / Frame data](motion-1.23.csv)

本地补丁版模拟转头、眨眼、口型、手臂和追踪中断。构建成功，475 项测试通过，3 项跳过。摆链使用 30、60、120 和 240 Hz 相同采样输入复查。实际摄像头和 VTS 播放未验证。  
The local patch passed its production build and 475 tests with three skips. The pendulum test compared the same held inputs at 30, 60, 120 and 240 Hz. The video uses simulated turns, blinks, speech, arm motion and tracking loss. Live webcam input and VTS playback remain unverified.

<a name="v1-22-0"></a>

## 幻光 1.22 与 1.21 对比 / Huanguang 1.22 vs. 1.21

[版本索引 / All versions](versions.md) · [57d7c3b](https://github.com/HGNICK/huanguang-live2d1.0/tree/57d7c3bbfc250e2209e144926bc15e1dc897f70f) · [图文对比 / Overview](overview-1.22-1.24.md#overview-1-22)

2026-12-17 · [正面角色 / Front](../README.md) · [前发拆分 / Hair map](../characters/huanguang/reference/forelocks-xy.webp) · [站姿坐标 / Stance](../characters/huanguang/reference/body-xy.webp) · [完整网格 / Grid](../characters/huanguang/xy-grid.json) · [补丁 / Patch](../studio-patch/huanguang-1.22.patch)

- 从幻光已有原画拆出顶发和八束前发。05 保留独立原画，交界处在不透明层下补足 8 个原图像素。补丁增加各束的跟随延迟。  
  Split the existing art into one fixed crown and eight independently weighted locks. Lock 05 retains its own texture. The opaque seams allow eight source texels of overlap. The patch adds separate response times to a shared spring.
- 校正躯干、腰线、上臂和鞋底，去掉旧补丁重复施加的腰部倾斜补偿。耳机挂到头部，默认关闭。  
  Aligned the torso, belt, upper arms and soles. Removed a second waist correction from the previous patch. Headphones now use the head accessory slot and stay off.
- 保留原始参考资料和个人迭代记录。[1.21 说明 / Previous overview](https://github.com/HGNICK/huanguang-live2d1.0/blob/b949cd44fc7d78efa5dd33e22536b78331328840/README.md) · [1.21 模拟 / Earlier simulation](camera-1.21.mp4)

### 原版与补丁版检查对比 / Stock and patched renderer checks

| 检查 / Test | 原版 / Stock | 补丁 / Patched |
| --- | --- | --- |
| 九轴与回中 / Nine poses and return | [颈轴与双眼 / Coordinates](camera-1.22.csv) | [颈轴与双眼 / Coordinates](camera-1.22-patched.csv) |
| 发根与发梢 / Root and tip travel | [双向测试 / Sway](locks-1.22.csv) | [双向测试 / Sway](locks-1.22-patched.csv) |
| 图层 / Layers | [122 层可见 / 122 visible](layers-1.22-front.csv) | [108 层变形，14 层鞋部固定 / 108 deformed, 14 planted](layers-1.22-front-patched.csv) |

用提供的 Studio 源码在本地 WebGL 2 渲染。正视跟随开启时，九组输入中的颈部 X 均为 500，眼高差为 0。两端输入下八束发根的偏移为 0。源码测试 468 项通过，3 项跳过，0 项失败。  
The supplied Studio source ran locally with WebGL 2. With Front camera follow active, all nine head inputs kept the neck at X = 500 and both eyes level. All eight locks stayed attached at both sway extremes. The source suite passed 468 tests with three skips and zero failures.

下方记录只描述各自版本。 / Earlier sections document the controls and results for those releases.

<a name="v1-21-0"></a>

## 幻光 1.21 与 1.20 对比 / Huanguang 1.21 vs. 1.20

[版本索引 / All versions](versions.md) · [b949cd4](https://github.com/HGNICK/huanguang-live2d1.0/tree/b949cd44fc7d78efa5dd33e22536b78331328840)

2026-12-16 · [在线查看 / Open Studio](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0) · [使用说明 / Setup](../README.md) · [源码补丁 / Patch](../studio-patch/huanguang-1.21.patch)

| 范围 / Scope | 幻光更新 / Huanguang changes |
| --- | --- |
| 角色入口 / Selection | 仅保留原有正视角色，构建器只输出一套绑定。 / The original front character is the only entry and build target. |
| 网页 / Hosted Studio | 正视跟随抑制头部侧倾、躯干偏移和双眼差动，保留俯仰、左右跟随、同步视线、真人眨眼和口型。 / Front camera follow removes roll, torso drift and differential gaze while keeping nods, small turns, shared gaze, live blinks and speech. |
| 源码 / Patched Studio | 初始稳定 0.45 秒取中位姿势。连续移动达 1.2 秒后沿用 Studio 的校准零点。保留手动校准，限制反向速度，追踪丢失后平缓回正。 / Average 0.45 s of stable input. Fall back to Studio’s origin after 1.2 s of continuous motion. Respect manual calibration, limit reversal speed and ease to center on signal loss. |
| 素材 / Design | [正侧背参考图 / Front, side and rear reference](../characters/huanguang/reference/huanguang-three-view.png) 仅供绘制，侧面和背面是推测。 / Profile and rear details are inferred for artwork review only. |

### 网格与动态验证对比 / Pose and motion checks

| 检查 / Check | 结果 / Result |
| --- | --- |
| [九轴与回中 / Nine poses and reset](camera-1.21.csv) | 原版渲染器，正视跟随开启。九点左右眼高差均为 0，颈轴 x = 504。 / With the preset in the stock renderer, both eyes stayed level at all nine points. Neck x stayed at 504. |
| [图层 / Layers](layers-1.21-front.csv) | 118 个部件，117 个启用。逐层隐藏均能测到画面变化，耳机关闭。 / Each of the 117 enabled meshes out of 118 changed the image when hidden. The headset is off. |
| [模拟动作 / Simulated tracking](camera-1.21.mp4) | 补丁渲染器，6 秒、30 fps。合成输入包含转向、点头、眨眼、口型和信号丢失。 / The patched renderer runs six seconds of synthetic turns, nods, blinks, speech and tracking loss at 30 fps. |
| [补丁测试 / Patch tests](../studio-patch/README.md) | 24、30、60、120 Hz 模拟追踪。464 项通过，3 项跳过，0 项失败，构建成功。 / Simulated tracking at 24, 30, 60 and 120 Hz. 464 tests passed, 3 skipped, 0 failed. Production build passed. |

在本地使用提供的源码测试。九轴输入为 −30、0、+30 的组合，眼中心最大横移约 3.43，纵移约 3.16 个模型单位。此处数值不含额外视线偏移。实际摄像头与本地 VTS 仍需实测。  
Local tests used the supplied source. At all combinations of −30, 0 and +30, the midpoint of the eyes moved at most 3.43 model units horizontally and 3.16 vertically with gaze centered. Live camera and local VTS playback remain unverified.

**云端导入 / Hosted import** · [1.21 测试链接 / Pinned 1.21 preview](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@5e26152c6e078f373e64656eb9c77178aa86b659&char=huanguang&mode=manual&zoom=1.85&panY=-0.85)

网页识别到一个幻光角色，并已验证「正视跟随」可开启。测试用云浏览器无法启动 WebGL 2，界面显示三轴回退，无法验证在线画面与实机面捕。上方九轴数据和演示均来自本地渲染。  
The hosted package showed one Huanguang character and accepted the Front camera follow toggle. The test browser could not start WebGL 2 and showed the three-axis fallback. The nine-pose measurements and preview above came from local rendering. Live hosted tracking remains unverified.

## 当前版本与历史记录 / Current and archived versions

- [1.6–1.20 及早期记录 / Character changes and earlier notes](history-through-1.20.md)
- [1.7–1.20 源码补丁说明 / Source patch history](studio-through-1.20.md)
- [1.20 颈部对比 / Neck alignment](neck-1.20.jpg) · [1.19 口型 / Mouth](mouth-1.19.jpg) · [1.17 面部 / Face](face-1.17.jpg)

<!-- Future personal changes must build on the supplied langcore-source_2.zip source and preserve every reference.  后续更新保留首行双语对比及来源链接，更新记录仅收录幻光自己的迭代。 Keep the bilingual comparison and both source links first. Release notes cover Huanguang changes only. -->
