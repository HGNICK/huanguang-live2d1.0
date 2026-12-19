# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

**历史归档 / Historical record** · [返回更新目录 / Back to index](README.md) · [1.20 主页 / Previous overview](https://github.com/HGNICK/huanguang-live2d1.0/blob/f4b683385ebd6b8cab0a866c7e6499147bf9d147/README.md)

旧版角色和控制名称仅供追溯。旧版转头链接固定到 1.20。  
Older names and controls describe previous releases. The historical Motion preview is pinned to 1.20.

[历史预览 / Earlier preview](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/locks.mp4) · [历史正面动作 / Earlier front-facing motion](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/upright.mp4) · [历史转头测试 / Earlier head turns](locks.jpg)

## 幻光版本对比 / Huanguang version comparison

<a name="v1-20-0"></a>

### 1.20.0 · 九轴开关前后的正面比较 / Front view with nine-axis deformation off and on

[版本索引 / All versions](versions.md) · [f4b6833](https://github.com/HGNICK/huanguang-live2d1.0/tree/f4b683385ebd6b8cab0a866c7e6499147bf9d147)

[正视近景 / Front](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [正视检查 / Front audit](layers-1.20-front.csv) · [转头检查 / Motion audit](layers-1.20-turn.csv) · [源码补丁 / Source patch](../studio-patch/huanguang-1.20.patch)

幻光的双眼、眉毛、腮红和嘴部以颈部中线为基准。调整颈部和衣领的初始位置，让袖子上缘延伸至兜帽下方。保留原始贴图，耳机继续关闭。  
Huanguang aligns the eyes, brows, blush and mouth to the neck axis. The neck and collar now meet under the jaw. The sleeve tops extend beneath the hood. The source textures remain intact and the headset stays hidden.

在提供的 Studio 原版渲染器中，关闭九轴后，静止时双眼中心的高度差从 3.46 个模型单位降至 0。打开九轴后高度差也为 0。左右列分别为 1.19 和 1.20，上排关闭九轴，下排打开九轴。  
In the supplied Studio renderer at rest, the difference in eye height with nine-axis deformation disabled fell from 3.46 model units to zero. Both eyes also stayed level with it enabled. Left column 1.19, right column 1.20. Top row off, bottom row on.

![幻光正视对比 / Huanguang neutral pose comparison](neck-1.20.jpg)

网站面捕会传入侧倾。要保持正视并跟随真人眨眼，每次载入后选择「自定义配件 → GitHub 仓库 → 幻光面捕 → 正面面捕」。  
The hosted site can still apply camera roll. For a level head with live blinks, select Custom Accessories → GitHub Repo → Huanguang camera → Front portrait after each load.

<a name="v1-19-0"></a>

### 1.19.0 · 正视与转头对比 / Front vs. Motion

[版本索引 / All versions](versions.md) · [4f49ab4](https://github.com/HGNICK/huanguang-live2d1.0/tree/4f49ab45b7ec6552d040cd8c6cfa068e0d15e555)

[正视近景 / Front](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [转头 / Motion](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@f4b683385ebd6b8cab0a866c7e6499147bf9d147&char=huanguang-motion&mode=manual&zoom=1.85&panY=-0.85) · [正视绑定 / Rig](../characters/huanguang/rig.json) · [正视检查表 / Front audit](layers-1.19-front.csv) · [转头检查表 / Motion audit](layers-1.19-turn.csv) · [源码补丁 / Source patch](../studio-patch/huanguang-1.19.patch)

**正视版直接限制偏航、俯仰引起的五官偏移和视线移动。** 网站仍会传入侧倾和身体位移。要固定身体和头部并跟随真人眨眼，请在「自定义配件 → GitHub 仓库 → 幻光面捕」选择「正面面捕」。如果真人眨眼识别不对称，可改选「正视镜头 · 同步眨眼」，它会接管眨眼节奏。耳机继续隐藏。  
**Front reduces yaw and pitch drift and centers the gaze in the rig.** On the public site, select Custom Accessories → GitHub Repo → Huanguang camera → Front portrait to suppress roll and translation with live blinks. For uneven tracking, Front · paired blink uses timed blinks. Select a preset again after reloading. Motion retains nine-way turns. The headset stays off.

![闭口、A、I、U、E、O / Rest and vowel tests](mouth-1.19.jpg)

每个版本各有 118 个网格。耳机关闭，另外 117 层各自使用独立 ID。58 层使用跟随点。手套、手指、袖口、鞋舌、鞋带、袜边、刘海和侧发等共享相应的关节或弹簧，保留独立的显隐控制。  
Each rig has 118 meshes. The 117 enabled parts include separate mesh regions for finger groups, cuffs, laces, stocking bands, jacket trim, hair and eye detail. Related pieces share motion drivers and have independent visibility controls.

新口型采用 RouteK 的 gemini-nano-banana-3 生成的[口型素材](../characters/huanguang/source/mouth-sprites.png)。十层分别用于唇线与两侧嘴角、口腔与唇缘、上齿、内舌以及圆唇的口腔、牙齿和舌头。  
The ten mouth meshes use an original RouteK sprite sheet. Open-mouth and rounded-mouth details clip to their respective cavities. Only the written design prompt went to the image service.

**2026-12-16 · 渲染检查 / Render checks**

![上排转头，下排正视 / Motion above and Front below](pose-1.19.jpg)

测试使用所提供源码的原版 WebGL 渲染器。三组头部角度取自 11.07、35.93、3.71 秒附近的面捕读数，其余输入为模拟值。图中没有开启姿势预设。  
The local WebGL test used the unmodified supplied renderer and synthetic poses. At yaw 22.4°, pitch 17.6° and roll 0.2°, the Front iris midpoint was about 0.20 model units from the moving neck axis. At larger roll angles the head still tilts in the hosted app unless a leveling preset is enabled.

检查表记录每层的渲染角色、顶点数、相对首帧的最大顶点位移、透明度范围、单独关闭时变化的像素数、遮罩和跟随点。每个部件在对应表情下分别关闭，480 × 480 帧内 RGBA 差值绝对值总和大于 3 的像素计入。  
The audit uses a fixed animation clock and a second identical control render. Each enabled layer must have nonzero vertex travel, positive opacity in some pose, and at least one changed pixel when individually hidden. Counts depend on framing and GPU. They measure the effect of visibility, including any dependent masks. The tests do not measure tracking accuracy with a live webcam. The patched Studio build passed 458 tests with three skipped.

<a name="v1-18-0"></a>

### 1.18.0 · 正视镜头与自由面捕对比 / Direct gaze vs. free tracking

[版本索引 / All versions](versions.md) · [4c51813](https://github.com/HGNICK/huanguang-live2d1.0/tree/4c5181372c832b8193bd3c3902827099458b711b)

[在线正面近景 / Close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=manual&zoom=1.85&panY=-0.85) · [预设 / Presets](../plugins/camera.json) · [源码补丁 / Source patch](../studio-patch/huanguang-1.18.patch)

**云端每次打开后选择「自定义配件 → GitHub 仓库 → 幻光面捕 → 正视镜头 · 同步眨眼」。**  
**After each load, select Custom Accessories → GitHub Repo → Huanguang camera → Face forward · paired blink.**

启动面捕后，这个预设将头、躯干和视线保持在正面，双眼定时同步眨动，保留口型和眉毛跟踪。若要自己控制眨眼，请选「正面面捕」。若要自由转头，请选「稳定面捕」。  
The new preset centers the head, body and gaze, pairs timed blinks and keeps speech and brows live. Choose **Front portrait** for camera blinks or **Level camera** to turn and nod. Only one preset runs at a time.

![1.17 自由面捕与 1.18 正视镜头模拟对比 / 1.17 free input above and 1.18 direct preset below](face-1.18.jpg)

上排为 1.17 未启用预设，下排为 1.18 启用正视预设。两排均以相同的三组角度模拟。调整九个头部姿势下的脸部网格，校正鼻尖与下巴，并微调刘海和侧发。耳机保持关闭。  
The two rows use the same three synthetic inputs. The face mesh now aligns the nose and chin more closely with the eyes across the nine key poses. The fringe and side locks were repositioned. Headset visibility stays off.

**2026-12-16 · 角度复现 / Angle replay**

| 测试时间 / Sample | 偏航 / Yaw | 俯仰 / Pitch | 侧倾 / Roll | 双眼中线横坐标 / Iris midpoint X, 1.17 → 1.18 |
| --- | --- | --- | --- | --- |
| 2.91 s | 17.1° | 0.9° | −30° | 359.39 → 504.00 |
| 14.26 s | 17.6° | −0.7° | −12.3° | 452.39 → 504.00 |
| 25.74 s | 16.5° | 14.4° | −3.4° | 500.81 → 504.00 |

截图只使用模型渲染。头部角度取自录屏读数，其余通道为模拟输入。坐标为模型单位，颈部中线为 x=504。  
The supplied stock renderer ran locally with the recorded angles and simulated eyelids, gaze and speech. Iris centers came from the deformed mesh, in model units. The neck axis is x=504. The sampled resting nose moved from x=499.31 to x=503.64. The test does not measure the user's live camera accuracy.

通过原版时间轴检查了 2,640 个采样点。源码测试通过 458 项，跳过 3 项。  
The stock timeline passed 2,640 samples. The patched suite passed 458 tests with three skipped, including direct camera checks at 30, 60 and 120 Hz among the passing tests.

<a name="v1-17-0"></a>

### 1.17.0 · 头顶、眼睑与腮红对比 / Crown, lids and blush

[版本索引 / All versions](versions.md) · [af58cbc](https://github.com/HGNICK/huanguang-live2d1.0/tree/af58cbc558725ded1d069501c4d2e28828ebd652)

[在线近景 / Close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=manual&zoom=1.85&panY=-0.85) · [相机预设 / Presets](../plugins/camera.json) · [源码补丁 / Patch](../studio-patch/huanguang-1.17.patch)

![上排 1.16，下排 1.17 / 1.16 above and 1.17 below](face-1.17.jpg)

**耳机保持隐藏 / Headset stays off**  
将头顶和发根向肩膀中线移动，保留眼睛的水平基准。进一步扩大眼睑开口，减轻眼睛向内聚拢的感觉，降低腮红峰值。  
Shifted the crown and hair roots toward the shoulder centerline while retaining the level eye line. Increased the eyelid opening, moved the irises slightly apart and softened the strongest blush.

**在线面捕 / Hosted tracking**  
开启摄像头并校准，在「自定义配件 → GitHub 仓库 → 幻光面捕」中选择模式。预设默认关闭，再次点击可停止。  
Enable the camera, look forward and press **Zero**. In **Custom Accessories → GitHub Repo → Huanguang camera**, select one mode. Presets start off. Click the selected mode again to stop.

| 模式 / Mode | 效果 / Behavior |
| --- | --- |
| 居中自动眨眼 / Centered auto-blink | 固定头部，定时双眼同步眨动，保留视线和口型。 / Holds the head still and pairs timed blinks. Gaze and speech stay live. |
| 头部居中 / Centered head | 固定头部，保留摄像头眨眼。 / Keeps the head centered and preserves camera blinks. |
| 稳定面捕 / Level camera | 允许转头和点头。 / Allows yaw and pitch. |

**2026-12-16 · 合成姿势检查 / Synthetic pose review**  
原版渲染器在 600 × 600、缩放 3.65 下测试。第 89 行的头顶轮廓中点由 x=328 移至 306，眼睛中点约为 305。半睁测试中，两侧可见蓝色虹膜估算面积分别为 387 和 386 像素。  
At maximum blush, the difference between the two red-minus-green cheek samples was 1.2 levels. The optional 22-second blink preset passed 2,640 timeline samples, including six paired closures. The source suite passed 454 tests and skipped three. Automatic matching of camera-driven lids requires the patch. The published images use synthetic poses. The user recording was kept private.

<a name="v1-16-0"></a>

### 1.16.0 · 眼睛、腮红与头部居中对比 / Eyes, blush and head alignment

[版本索引 / All versions](versions.md) · [52d20ab](https://github.com/HGNICK/huanguang-live2d1.0/tree/52d20ab1477b332396c3228a9e569e84638fd094)

[在线近景 / Close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=manual&zoom=1.85&panY=-0.85) · [面捕预设 / Camera presets](../plugins/camera.json) · [源码补丁 / Source patch](../studio-patch/huanguang-1.16.patch)

![上排 1.15，下排 1.16，均隐藏耳机 / Headset off in both rows, 1.15 above and 1.16 below](face-1.16.jpg)

**耳机暂停使用 / Headset paused**  
保留原贴图、绑定和引用，收到明确恢复请求前保持隐藏。调整眼白、虹膜、睫毛、闭眼层和眉毛。两侧腮红分别定位，补偿原画的深浅差异。正面时双眼中点对齐肩膀中线。  
Keep the headset hidden until the owner requests its return. Its original artwork and bindings are preserved. The larger eyes have matching iris masks and blink layers. Individually weighted cheek layers replace the generic blush effect. In neutral, the midpoint between the irises aligns with the shoulder centerline.

**面捕 / Camera**  
开启摄像头，正视前方点击「校准」。在自定义配件的 GitHub 仓库页找到「幻光面捕 → 头部居中」。再次点击可停止。想保留转头与点头时使用「稳定面捕」。  
Enable the camera and press **Zero** while looking forward. Open **Custom Accessories → GitHub Repo → Huanguang camera → Centered head**. It holds the head and torso still while retaining gaze, blinks, brows and speech. Click again to stop. Choose **Level camera** to keep yaw and pitch. Hosted presets start off. Automatic handling of small tracking offsets and uneven lids requires the source patch.

**2026-12-16 · 原版渲染器检查 / Stock renderer checks**  
600 × 600 渲染，缩放 3.65。左右虹膜中点横坐标 504.002，肩膀中线 504。九个姿势中，左右虹膜锚点的最大高度差为 0.329 个模型像素以内。闭眼时未检测到蓝色虹膜。  
At 600 × 600 and 3.65 zoom, the estimated blue iris areas in the open-eye sample changed from 373 and 355 pixels to 464 and 449. The absolute difference in mean red minus green across paired 26 × 18 cheek samples fell from 5.8 to 1.8 at rest and from 13.2 to 1.5 at full blush. These are sample measurements from synthetic poses. The original recording stays private. All four presets passed 120 timeline samples each. Source tests passed 453 with three skipped.

<a name="v1-15-0"></a>

### 1.15.0 · 原始面捕与稳定面捕对比 / Raw and stabilized camera input

[版本索引 / All versions](versions.md) · [8142a48](https://github.com/HGNICK/huanguang-live2d1.0/tree/8142a48643499e253315cc9b95b0cd3968c8ea3b)

[打开幻光 / Open Huanguang](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=manual&zoom=0.96) · [面捕预设 / Camera presets](../plugins/camera.json) · [源码补丁 / Source patch](../studio-patch/huanguang-1.15.patch)

![同一组模拟输入，上行 1.14，下行 1.15 稳定面捕 / Same simulated input, 1.14 above and 1.15 with Level camera below](camera-1.15.jpg)

开启摄像头，面向正前方点击「校准」。在「扩展 → GitHub 仓库 → 扩展小插件 → 幻光面捕」选择一种模式，再点一次停止。  
Enable the camera and press **Zero** while looking straight ahead. Under **Extensions → GitHub Repo → Plugins & Add-ons → Huanguang camera**, select one preset. Press it again to stop. These JSON presets share Studio’s motion slot and remain off until selected.

| 预设 / Preset | 保留的动作 / Live motion |
| --- | --- |
| 稳定面捕 / Level camera | 转头、点头、视线和表情 / Yaw, pitch, gaze and expressions |
| 视线回中 / Center gaze | 转头、点头和表情 / Yaw, pitch and expressions |
| 正面面捕 / Front portrait | 眨眼、眉毛和说话 / Blinks, brows and speech |

三个预设均限制侧倾与身体位移。调整右鬓发避免遮眼，减小视线幅度，校正嘴形轴线，停用额外刘海阴影。自动同步眼睑与校准补偿需要源码补丁。  
All three presets suppress head roll, body rotation and translation. The rig moves the right temple lock away from the eye, reduces gaze travel, aligns mouth axes and disables the extra bangs shadow. Automatic lid matching and calibrated eye compensation require the patch.

**2026-12-16 · 检查记录 / Verification**  
原版渲染器模拟了正面、半闭眼、说话和闭眼四种状态。开启稳定面捕后，虹膜锚点最大高度差从 10.02 降至 0.18 个模型像素以内。黑点来源未确认。  
With four synthetic poses including −9° roll, the largest iris pivot height difference fell from 10.02 to under 0.18 model pixels when Level camera was enabled on the updated rig. Each preset passed 120 timeline samples. Source tests passed 451 with three skipped. No raw camera frames were published. A persistent dark spot on the skin could not be confirmed from the recording. Check again with the same lighting and the bangs shadow disabled.

<a name="v1-14-0"></a>

### 1.14.0 · 正面与九轴对比 / Front view and nine head poses

[版本索引 / All versions](versions.md) · [d149602](https://github.com/HGNICK/huanguang-live2d1.0/tree/d149602a1fccbe36eaf3a3be274b26a67c8dd288)

[正面检查 / Neutral](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=manual&zoom=0.96) · [动态演示 / Demo](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=demo&zoom=0.96) · [九轴对比 / Nine poses](nine-axis-1.14.jpg) · [源码补丁 / Source patch](../studio-patch/huanguang-1.14.patch)

![左起为旧版、1.14 标准版、1.14 补丁版 / From left, previous rig, stock 1.14 and patched 1.14](front-1.14.jpg)

**幻光角色包 / Huanguang rig**  
调整双眼在眼白内的位置，同步眼睑、星星眼、眉毛和嘴形。收小斜向转头时的网格偏移，调整上身与腰带位置，降低胸部、衣摆和抽绳的摆幅。  
Adjusted iris placement within both eyes, matched the eyelids and star overlays, and realigned the brows and mouth. Reduced diagonal head deformation, shifted the torso and waist ties toward the centerline and reduced bust, jacket and drawstring movement.

**幻光源码补丁 / Huanguang Studio patch**  
在线版使用角色包参数。自定义弹簧、视线回中与躯干锁定需应用补丁。演示模式会主动改变视线与身体角度，请用手动模式检查正面。  
The hosted site loads the rig. The new springs, linked gaze return and upright torso require the patch. Demo deliberately drives gaze and body angles. Use Manual to inspect the resting pose.

**2026-12-16 · 验证 / Verification**  
使用所提供的原版 Studio 源码渲染九个姿势，双眼虹膜锚点最大高度差由 0.668 降至 0.333 个模型像素。补丁版在反向后恢复中立输入 1.55 秒，虹膜锚点与起点一致。图片为源码渲染。  
The supplied stock renderer sampled yaw and pitch at −30°, 0° and +30° with zero roll. The largest vertical difference between iris pivots fell from 0.668 to 0.333 model pixels. The patched renderer returned both iris pivots to their starting coordinates after a reversal and 1.55 s at neutral. The images are source renders. The test suite passed 448 tests and skipped three. Live tracking and Cubism playback remain separate checks.

### 发束调整前后对比 / Hair motion comparison

保留分束与鬓角固定点，减小碎发与主发束之间的摆幅差。  
Reduced the difference in motion scales between bangs and wisps from 0.43 to 0.11 and between side locks and wisps from 0.25 to 0.10. Outer rear locks now use 0.53. Temple anchors, textures and 1.13.0 patch compatibility are unchanged.

### 在线版与 VTube Studio 对比 / Hosted Studio vs. VTube Studio

[在线演示 / Launch demo](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=demo&zoom=0.96) · [7 秒录像 / 7-second render](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/showcase.mp4) · [极限姿势 / Stress poses](stress.jpg)

**幻光个人测试 / Huanguang QA**  
沿用 1.13.0 绑定。使用所提供的原版 Studio 渲染器离线测试，非网站录屏。600×600、缩放 0.96 下，140 帧演示与 32 组极限输入均未触及画布边缘。极限姿势下肩线倾斜，耳罩与头发的相对位置仍需近看。  
The supplied stock renderer ran the demo equations at 60 simulation steps per second, sampling at 20 fps. All 140 frames and 32 additional pose combinations cleared the 600×600 canvas edges at 0.96 zoom. Stress inputs combined ±30° head angles, ±10° body X/Z, independent arm endpoints, eye closure and mouth opening. The shoulders tilt visibly. The lower 60 pixels show up to 3 px variation in the left silhouette edge across stress poses. Recheck foot placement and earcup contact at full resolution. The hosted package alone cannot install the custom elbow and upright controls.

**本地检查 / Local checks**  
安装 Pillow 后运行 `python preflight.py` 检查绑定。另行导出 Cubism 模型后运行 `python preflight.py "path/to/export"`。当前角色包不能直接在 VTS 中加载。  
With Pillow installed, run `python preflight.py` for the LangCore rig. The 49 parts use 46 textures. Each temple shares a side lock texture and both cheeks use one falloff map. Check for double contours when turning. For [VTube Studio](https://github.com/DenchiSoft/VTubeStudio/wiki/Loading-your-own-Models), create and export a Cubism rig separately. Pass its directory to the script to check references and physics. Then test tracking calibration, asymmetric blinks, mouth closure, elbow limits and physics recovery in VTS. File checks cannot validate parameter mappings or playback.

<a name="v1-13-0"></a>

### 1.13.0 · 单手伸展与双手间距 / Single-hand reach and two-hand clearance

[版本索引 / All versions](versions.md) · [c184f99](https://github.com/HGNICK/huanguang-live2d1.0/tree/c184f99947fb7609701a01d7d4db3aa27cadae8a)

![左 1.12，右 1.13 / Left 1.12, right 1.13](clearance.jpg)

[同动作对比 / Matched motion preview](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/clearance.mp4) · [完整补丁 / Full patch](../studio-patch/huanguang-1.13.patch) · [安装 / Setup](../studio-patch/README.md)

单手可越过身体中线。双手接近同一高度且间距不足时，前臂略微向外转，袖口和手腕一起跟随。需使用 1.13 补丁。  
One hand can reach across the centerline. When hands approach at similar heights, the forearms ease apart with the cuffs and hands moving together. Requires the 1.13 patch.

相同单手输入下，右手向内多伸约 60 个模型像素，左手位置不变。144 个深弯姿势中，采样轮廓的最小水平间距为 8.84 个模型像素。  
With identical input, the right hand reached about 60 model pixels farther inward while the left stayed in place. The minimum sampled horizontal clearance was 8.84 model pixels across 144 deep-bend poses.

<a name="v1-12-0"></a>

### 1.12.0 · 急停与反向对比 / Stops and reversals

[版本索引 / All versions](versions.md) · [a4a9f65](https://github.com/HGNICK/huanguang-live2d1.0/tree/a4a9f65f143807f53ca5a20af95aeadd5d37845a)

![左 1.11，右 1.12 / Left 1.11, right 1.12](reach.jpg)

[动作测试 / Motion test](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/reversal.mp4) · [完整补丁 / Full patch](../studio-patch/huanguang-1.12.patch) · [安装与测试 / Setup and checks](../studio-patch/README.md)

左右肩分别平滑响应，肘和腕跟随各自的肩部。手臂向内收时，深弯角度逐渐受限，减少手指交叠。  
Each shoulder now eases into motion independently. The elbow and wrist follow that shoulder. A gradual limit on deep inward bends reduces finger overlap.

同一段 240 帧、60 Hz 的突变输入测试中，角色右腕最大单帧位移从 163.27 降到 39.00 个模型像素。视频按 20 fps 输出。此优化需使用 1.12 补丁。  
In a 240-frame test at 60 Hz with identical abrupt inputs, peak right-wrist travel fell from 163.27 to 39.00 model pixels per frame. The video samples the test at 20 fps. The new response requires the 1.12 patch.

<a name="v1-11-0"></a>

### 1.11.0 · 耳机贴合与动态对比 / Headband fit and motion

[版本索引 / All versions](versions.md) · [126f244](https://github.com/HGNICK/huanguang-live2d1.0/tree/126f2446671f557bfa448629f06f4a15b0ad1b3a)

![左 1.10，右 1.11 / Left 1.10, right 1.11](headband.jpg)

[动态预览 / Motion preview](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/breathe.mp4) · [完整补丁 / Full patch](../studio-patch/huanguang-1.11.patch)

调整头带弧度和耳罩位置，收紧鬓发摆幅。开启九轴头部网格后，同倍率正面近景中头带下方的最大透明间隙由 17 像素降至 0。  
Refitted the arch and earcups and reduced temple hair travel. With nine-axis grids enabled, the largest transparent gap under the band in the matched front close-up fell from 17 pixels to zero.

补丁版对呼吸和胸部运动分别做平滑处理，减弱追踪抖动。前发、侧发与后发共享部分运动，发梢保留延迟。正面锁定和关节控制保留。  
The patch smooths breathing and chest motion separately to reduce tracker jitter. Fringe, side and rear hair share part of their motion while retaining tip lag. The forward lock and joint controls remain active.

<a name="v1-10-0"></a>

### 1.10.0 · 站姿前后对比 / Stance before and after

[版本索引 / All versions](versions.md) · [f858e27](https://github.com/HGNICK/huanguang-live2d1.0/tree/f858e277cfbe2c353d23ba806899038f40f70462)

![左 1.9，右 1.10 / Left 1.9, right 1.10](stance.jpg)

[正面动作预览 / Front-facing motion](upright.mp4) · [1.10 完整补丁 / Full patch](../studio-patch/huanguang-1.10.patch)

标准角色包对齐腰线、骨盆、膝盖、脚踝和鞋底。原始图层保持不变。标准 Studio 仍可通过追踪改变朝向。  
The character package realigns the waist, hips, knees, ankles and soles while preserving the original source layers. Standard Studio can still turn the character during tracking.

1.10 补丁将头部、身体和视线锁定在正面，保留呼吸、眨眼、口型、独立关节与发束物理。此前的转头预览展示旧版本。  
The 1.10 patch locks head, body and gaze forward. Breathing, blinking, mouth shapes, joints and hair physics remain active. Turn previews below show earlier versions.

<a name="v1-9-0"></a>

### 1.9.0 · 独立关节与统一发束控制 / Independent joints and shared hair motion

[版本索引 / All versions](versions.md) · [78db951](https://github.com/HGNICK/huanguang-live2d1.0/tree/78db951d5059189193dbbdf6463bc31079413c90)

[动作预览 / Motion preview](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/joints.mp4) · [安装与控制说明 / Setup and controls](../studio-patch/README.md) · [1.9 完整补丁 / Full patch](../studio-patch/huanguang-1.9.patch)

- 左右肘、左右腕可以分别调整。关节角度叠加在自然跟随动作上，归零后恢复自动跟随。  
  Each elbow and wrist has its own angle offset. Zero restores automatic follow-through.
- 一个滑杆控制 12 束头发的物理摆幅，发根保持固定，发梢保留各自的响应。  
  One slider scales the secondary motion of all 12 locks while preserving anchored roots and individual tip response.
- 五个滑杆位于补丁版的「身体」面板。仅在标准线上 Studio 导入角色包时不会显示。  
  All five sliders appear in the patched Body panel. Importing the character into unmodified Studio alone does not add sliders.

<a name="v1-8-0"></a>

### 1.8.0 · 肩臂与衣摆联动对比 / Arm and jacket motion

[版本索引 / All versions](versions.md) · [a06bae3](https://github.com/HGNICK/huanguang-live2d1.0/tree/a06bae3190c6c1f3ae4d71484f7681cf54b40969)

[同动作对比视频 / Matched motion test](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/follow.mp4) · [1.8 源码补丁 / Source patch](../studio-patch/huanguang-1.8.patch) · [安装及署名 / Installation and credits](../studio-patch/README.md)

- 左侧 01 · 标准版调整肩轴、袖口网格和衣襟固定点，增加抽绳与外层后发的摆幅。  
  Left 01 · The standard rig revises shoulder pivots, sleeve meshes and jacket anchors. The cords and outer rear locks have more travel.
- 右侧 02 · 补丁版左右手臂分别响应。肩部先抬起，手肘、手腕和外套下摆依次跟随。  
  Right 02 · The patch gives each arm its own response. The shoulder lifts first, followed by the elbow, wrist and jacket hem.
- 使用相同的 40 个脚本姿势，补丁版袖口接缝最大采样偏差从 1.7 的 0.1205 降至 0.0627 个模型像素。  
  In 40 matched scripted poses, the maximum sampled sleeve seam offset fell from 0.1205 model pixels in the 1.7 patch to 0.0627 in 1.8.

<a name="v1-7-0"></a>

### 1.7.0 · 标准版与源码补丁对比 / Standard vs. patched motion

[版本索引 / All versions](versions.md) · [3fe0405](https://github.com/HGNICK/huanguang-live2d1.0/tree/3fe0405c6a4fd872f0ce3ff731d99822a41d8db5)

[左右对比视频 / Side-by-side video](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/arms.mp4) · [源码补丁与署名 / Source patch and credits](../studio-patch/README.md)

- 左侧 01 · 标准版调整肩部旋转中心、袖口网格、外套固定点和抽绳摆幅。  
  Left 01 · The standard rig revises shoulder pivots, sleeve meshes, jacket anchors and drawstring motion.
- 右侧 02 · 可选补丁增加肘部弯曲、手腕跟随和随抬臂变化的衣摆。需在所提供源码上应用补丁并重新构建。  
  Right 02 · The optional patch adds elbow flex, wrist follow-through and arm-driven hem lift. It requires rebuilding the supplied Studio source.
- 40 个补丁版测试姿势中，肩腕锚点无可测偏移，抽样接缝偏差均小于 0.13 个模型像素。  
  Across 40 patched poses, shoulder and wrist anchors showed no measurable drift. Sampled seam offsets stayed below 0.13 model pixels.

<a name="v1-6-0"></a>

### 1.6.0 · 发束运动 / Hair motion

[版本索引 / All versions](versions.md) · [d5cafef](https://github.com/HGNICK/huanguang-live2d1.0/tree/d5cafef2974c9362622d4ca3f894049aee44d460)

- 两侧鬓发加入物理运动，可动发片从 10 片增至 12 片。转头时，脸侧发束向外让开，减少遮眼。  
  Both temple locks now move, bringing the moving hair sections from 10 to 12. Pose adjustments guide the cheek locks away from the eyes on turns.
- 发根跟随头部，中段与发梢逐步增加摆幅。后发外层的摆幅大于内层。  
  Roots stay anchored while motion increases through the middle and tips. Outer rear locks travel farther than inner locks.
- 按发束分配网格，将本轮初稿的头发网格单元从 13,824 减至 6,704。  
  Mesh density varies by section, reducing configured hair cells from 13,824 in the first 1.6 draft to 6,704.

### 历史更新 / Earlier Huanguang releases

| 版本 / Version | 幻光改动 / Huanguang changes |
| --- | --- |
| [1.5.0](hair.jpg) | 拆分后发，增加遮耳发片并校正倾角。 / Split rear hair, covered the ears and corrected head tilt. |
| 1.4.0 | 分离侧发，统一袖套与肩部连接。 / Separated side locks and matched sleeves and shoulder anchors. |
| [1.3.0](fit.jpg) | 调整耳机、头部转向和呼吸。 / Refined headset fit, head turns and breathing. |
| [1.2.x](sway.jpg) | 拆分四肢、外套与抽绳，固定连接点。 / Separated limbs, jacket panels and cords and anchored their seams. |
| [1.1.x](blink.jpg) | 调整头颈对齐和眨眼。 / Improved neck alignment and blinking. |

[早期完整记录 / Full earlier notes](https://github.com/HGNICK/huanguang-live2d1.0/blob/9921a854967d69daaa351b3387b7a592384e1487/README.md)

<a name="v1-5-0"></a>

### 1.5.0 · 拆分后发，遮住双耳并校正发型倾角。

Segmented the back hair, covered the ears and leveled the cut.

前、中、后发分开处理，侧发挡住耳部。[发型截图](hair.jpg) / The cheek locks cover the ears as the back hair moves. [Hair test](hair.mp4)

[版本索引 / All versions](versions.md) · [9921a85](https://github.com/HGNICK/huanguang-live2d1.0/tree/9921a854967d69daaa351b3387b7a592384e1487)

<a name="v1-4-0"></a>

### 1.4.0 · 拆分刘海与侧发，统一袖套与肩部连接。

Separated fringe and cheek locks and matched the two shoulder joins.

左右袖口使用一致的切边，肩部固定，头梁上移。  
Matched cuff cuts, stabilized the shoulders and raised the headset arch.

[版本索引 / All versions](versions.md) · [a549b75](https://github.com/HGNICK/huanguang-live2d1.0/tree/a549b75089cde059b15892e0fa1a7e6cf66b9588)

<a name="v1-3-0"></a>

### 1.3.0 · 联动头部九轴、耳机和上衣呼吸。

Linked head turns, the headset anchor and shirt motion.

耳机随发顶定位，上衣响应呼吸和转身。[耳机近景](fit.jpg) / The headset follows the crown and the shirt follows breathing and turns. [Motion](fit.mp4)

[版本索引 / All versions](versions.md) · [417501f](https://github.com/HGNICK/huanguang-live2d1.0/tree/417501f227b396f73f639a6c0def197fe93d33ac)

<a name="v1-2-1"></a>

### 1.2.1 · 为衣袖、腰部与髋部等增加 11 个绑定点。

Added 11 mesh bindings for sleeves, waist, hips and other joins.

手套跟随袖套，鞋子跟随腿部，抽绳在腰头共用固定点。  
Hands follow sleeves, shoes follow legs and both cords share a waistband anchor.

[版本索引 / All versions](versions.md) · [b125d1d](https://github.com/HGNICK/huanguang-live2d1.0/tree/b125d1d84c9e994a813a4c67b8e320dc3b09696d)

<a name="v1-2-0"></a>

### 1.2.0 · 分离四肢、外套与抽绳。

Separated limbs, jacket panels and drawstrings.

左右外套下摆可独立摆动，手腕跟随手臂。[动作截图](sway.jpg) / Separate jacket hems sway while wrists follow the arms. [Motion](sway.mp4)

[版本索引 / All versions](versions.md) · [1e41ba9](https://github.com/HGNICK/huanguang-live2d1.0/tree/1e41ba9ee9da572ebb47bc6a97e019a7327b5d22)

<a name="v1-1-2"></a>

### 1.1.2 · 将头部顺时针校正 7°，补全下颌后的颈部。

Rotated the head 7° clockwise and extended the neck behind the jaw.

转头和侧倾时，下颌后方保留颈部覆盖，原图未改。  
The extra neck coverage protects the chin seam during turns and rolls. The original artwork remains intact.

[版本索引 / All versions](versions.md) · [ea51d4e](https://github.com/HGNICK/huanguang-live2d1.0/tree/ea51d4e5cd620eec1f49d741108c7c712902ff86)

<a name="v1-1-1"></a>

### 1.1.1 · 让上下睫毛沿眼睑遮罩开合。

Matched the upper and lower lashes to the blink masks.

上眼线随眼睑移动，下睫毛沿眼白下缘闭合。[九步眨眼](blink.jpg) / The upper lash follows the lid while the lower lash follows the sclera edge. [Blink sequence](blink.jpg)

[版本索引 / All versions](versions.md) · [33ec9aa](https://github.com/HGNICK/huanguang-live2d1.0/tree/33ec9aa52188d383b0c7efc248eb68a80b54b029)

<a name="v1-1-0"></a>

### 1.1.0 · 建立网页加载用的 21 片运行模型。

Fitted 21 runtime parts to the remote loader’s canvas limit.

把运行用画布调整到网页加载范围内，保留原始图层。  
The web package uses a smaller canvas and retains the original layers for editing.

[版本索引 / All versions](versions.md) · [049f436](https://github.com/HGNICK/huanguang-live2d1.0/tree/049f43614e1542314ca37a963ebc2e2f8373b7fb)

<a name="v1-0-0"></a>

### 1.0.0 · 建立角色包，保存四张原始图层。

Created the character package and stored the four original layers.

四张原始图层为前发、脸部、身体和耳机，画布为 5440 × 3060。  
The initial 5440 × 3060 artwork separates the fringe, face, body and headphones.

[版本索引 / All versions](versions.md) · [0103079](https://github.com/HGNICK/huanguang-live2d1.0/tree/0103079f5e312455755d32fa2841c280a05bd490)

### 1.6 预览与验证 / 1.6 preview and checks

在 Studio 中导入 `HGNICK/huanguang-live2d1.0`，开启物理与九轴头部运动。预览暂时隐藏耳机，便于观察鬓发。默认模型佩戴耳机。标准版手臂仍以肩部为轴，没有独立肘关节。  
Import `HGNICK/huanguang-live2d1.0` with physics and nine-axis head motion enabled. The preview hides the headset to show the temple locks. The model wears it by default. Standard arm motion still uses shoulder pivots without independent elbows.

1.6.0 发束预览使用所提供的源码渲染 200 帧脚本动作，包括转向、反向和停顿。此仓库为角色包，不含 Cubism 模型或 SDK。  
For the 1.6.0 hair preview, the supplied Studio source rendered 200 scripted frames locally, including turns, reversals and a pause. This character package contains no Cubism model or SDK.

[原画 / Artwork](../characters/huanguang/parts/) · [运行时贴图 / Textures](../characters/huanguang/parts/runtime/) · [清单 / Manifest](../langcore.json) · [角色配置 / Pack](../characters/huanguang/pack.json)

<!-- Future personal changes must build on the supplied langcore-source_2.zip source and preserve every reference.  后续更新保留首行双语对比及来源链接，更新记录仅收录幻光自己的迭代。 Keep the bilingual comparison and both source links first. Release notes cover Huanguang changes only. -->
