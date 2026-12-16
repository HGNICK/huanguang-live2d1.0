# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

[打开幻光 / Open Huanguang](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0) · [历史预览 / Earlier preview](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/locks.mp4) · [绑定 / Rig](characters/huanguang/rig.json)

[历史站姿 / Earlier stance](logs/stance.jpg) · [历史正面动作 / Earlier front-facing motion](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/upright.mp4)

[历史版本幻光转头测试 / Huanguang head turns](logs/locks.jpg)

## 模型结构对比 / Rig comparison

| 项目 / Feature | 语核酱 / LangCore NB3 v3 | 幻光 / Huanguang 1.20.0 |
| --- | --- | --- |
| 画布 / Canvas | 864 × 1152 | 1000 × 1530 |
| 总部件 / Parts | 47 | 118 |
| 头发 / Hair sections | 5 | 16 |
| 后发 / Back hair | 单片变形 / One warped mesh | 内外四束 / Four inner and outer locks |
| 前发与侧发 / Front and sides | 刘海、两侧发与呆毛 / Fringe, two side locks and crown tuft | 四片刘海、八片侧发 / Four fringe sections and eight side locks |
| 显式绑定 / Explicit grip bindings | 0 | 58 |
| 九轴网格 / Nine-axis grids | 未单独配置 / No explicit grids | 分组与逐束调整 / Group and per-lock adjustments |

对比基于提供的源码包 `langcore-source_2.zip`，内含 Studio 1.0.0 和模型 `3.0.0-commercial-nb3-full`。语核酱的呆毛有单独的弹簧。幻光的发束共用前、侧、后三组弹簧，同组发束的摆幅可以不同。  
The supplied archive contains Studio 1.0.0 and model `3.0.0-commercial-nb3-full`. LangCore has a dedicated crown-tuft spring. Huanguang uses shared front, side and rear spring channels with different motion scales per lock.

## 幻光版本对比 / Huanguang version comparison

### 1.20.0 · 九轴开关前后的正面比较 / Front view with nine-axis deformation off and on

[正视近景 / Front](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [正视检查 / Front audit](logs/layers-1.20-front.csv) · [转头检查 / Motion audit](logs/layers-1.20-turn.csv) · [源码补丁 / Source patch](studio-patch/huanguang-1.20.patch)

幻光的双眼、眉毛、腮红和嘴部以颈部中线为基准。调整颈部和衣领的初始位置，让袖子上缘延伸至兜帽下方。保留原始贴图，耳机继续关闭。  
Huanguang aligns the eyes, brows, blush and mouth to the neck axis. The neck and collar now meet under the jaw. The sleeve tops extend beneath the hood. The source textures remain intact and the headset stays hidden.

在提供的 Studio 原版渲染器中，关闭九轴后，静止时双眼中心的高度差从 3.46 个模型单位降至 0。打开九轴后高度差也为 0。左右列分别为 1.19 和 1.20，上排关闭九轴，下排打开九轴。  
In the supplied Studio renderer at rest, the difference in eye height with nine-axis deformation disabled fell from 3.46 model units to zero. Both eyes also stayed level with it enabled. Left column 1.19, right column 1.20. Top row off, bottom row on.

![幻光正视对比 / Huanguang neutral pose comparison](logs/neck-1.20.jpg)

网站面捕会传入侧倾。要保持正视并跟随真人眨眼，每次载入后选择「自定义配件 → GitHub 仓库 → 幻光面捕 → 正面面捕」。  
The hosted site can still apply camera roll. For a level head with live blinks, select Custom Accessories → GitHub Repo → Huanguang camera → Front portrait after each load.

### 1.19.0 · 正视与转头对比 / Front vs. Motion

[正视近景 / Front](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [转头 / Motion](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang-motion&mode=manual&zoom=1.85&panY=-0.85) · [正视绑定 / Rig](characters/huanguang/rig.json) · [正视检查表 / Front audit](logs/layers-1.19-front.csv) · [转头检查表 / Motion audit](logs/layers-1.19-turn.csv) · [源码补丁 / Source patch](studio-patch/huanguang-1.19.patch)

**正视版直接限制偏航、俯仰引起的五官偏移和视线移动。** 网站仍会传入侧倾和身体位移。要固定身体和头部并跟随真人眨眼，请在「自定义配件 → GitHub 仓库 → 幻光面捕」选择「正面面捕」。如果真人眨眼识别不对称，可改选「正视镜头 · 同步眨眼」，它会接管眨眼节奏。耳机继续隐藏。  
**Front reduces yaw and pitch drift and centers the gaze in the rig.** On the public site, select Custom Accessories → GitHub Repo → Huanguang camera → Front portrait to suppress roll and translation with live blinks. For uneven tracking, Front · paired blink uses timed blinks. Select a preset again after reloading. Motion retains nine-way turns. The headset stays off.

![闭口、A、I、U、E、O / Rest and vowel tests](logs/mouth-1.19.jpg)

每个版本各有 118 个网格。耳机关闭，另外 117 层各自使用独立 ID。58 层使用跟随点。手套、手指、袖口、鞋舌、鞋带、袜边、刘海和侧发等共享相应的关节或弹簧，保留独立的显隐控制。  
Each rig has 118 meshes. The 117 enabled parts include separate mesh regions for finger groups, cuffs, laces, stocking bands, jacket trim, hair and eye detail. Related pieces share motion drivers and have independent visibility controls.

新口型采用 RouteK 的 gemini-nano-banana-3 生成的[口型素材](characters/huanguang/source/mouth-sprites.png)。十层分别用于唇线与两侧嘴角、口腔与唇缘、上齿、内舌以及圆唇的口腔、牙齿和舌头。  
The ten mouth meshes use an original RouteK sprite sheet. Open-mouth and rounded-mouth details clip to their respective cavities. Only the written design prompt went to the image service.

### 1.18.0 · 正视镜头与自由面捕对比 / Direct gaze vs. free tracking

[在线正面近景 / Close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=manual&zoom=1.85&panY=-0.85) · [预设 / Presets](plugins/camera.json) · [源码补丁 / Source patch](studio-patch/huanguang-1.18.patch)

**云端每次打开后选择「自定义配件 → GitHub 仓库 → 幻光面捕 → 正视镜头 · 同步眨眼」。**  
**After each load, select Custom Accessories → GitHub Repo → Huanguang camera → Face forward · paired blink.**

启动面捕后，这个预设将头、躯干和视线保持在正面，双眼定时同步眨动，保留口型和眉毛跟踪。若要自己控制眨眼，请选「正面面捕」。若要自由转头，请选「稳定面捕」。  
The new preset centers the head, body and gaze, pairs timed blinks and keeps speech and brows live. Choose **Front portrait** for camera blinks or **Level camera** to turn and nod. Only one preset runs at a time.

![1.17 自由面捕与 1.18 正视镜头模拟对比 / 1.17 free input above and 1.18 direct preset below](logs/face-1.18.jpg)

上排为 1.17 未启用预设，下排为 1.18 启用正视预设。两排均以相同的三组角度模拟。调整九个头部姿势下的脸部网格，校正鼻尖与下巴，并微调刘海和侧发。耳机保持关闭。  
The two rows use the same three synthetic inputs. The face mesh now aligns the nose and chin more closely with the eyes across the nine key poses. The fringe and side locks were repositioned. Headset visibility stays off.

### 1.17.0 · 头顶、眼睑与腮红对比 / Crown, lids and blush

[在线近景 / Close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=manual&zoom=1.85&panY=-0.85) · [相机预设 / Presets](plugins/camera.json) · [源码补丁 / Patch](studio-patch/huanguang-1.17.patch)

![上排 1.16，下排 1.17 / 1.16 above and 1.17 below](logs/face-1.17.jpg)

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

### 1.16.0 · 眼睛、腮红与头部居中对比 / Eyes, blush and head alignment

[在线近景 / Close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=manual&zoom=1.85&panY=-0.85) · [面捕预设 / Camera presets](plugins/camera.json) · [源码补丁 / Source patch](studio-patch/huanguang-1.16.patch)

![上排 1.15，下排 1.16，均隐藏耳机 / Headset off in both rows, 1.15 above and 1.16 below](logs/face-1.16.jpg)

**耳机暂停使用 / Headset paused**  
保留原贴图、绑定和引用，收到明确恢复请求前保持隐藏。调整眼白、虹膜、睫毛、闭眼层和眉毛。两侧腮红分别定位，补偿原画的深浅差异。正面时双眼中点对齐肩膀中线。  
Keep the headset hidden until the owner requests its return. Its original artwork and bindings are preserved. The larger eyes have matching iris masks and blink layers. Individually weighted cheek layers replace the generic blush effect. In neutral, the midpoint between the irises aligns with the shoulder centerline.

**面捕 / Camera**  
开启摄像头，正视前方点击「校准」。在自定义配件的 GitHub 仓库页找到「幻光面捕 → 头部居中」。再次点击可停止。想保留转头与点头时使用「稳定面捕」。  
Enable the camera and press **Zero** while looking forward. Open **Custom Accessories → GitHub Repo → Huanguang camera → Centered head**. It holds the head and torso still while retaining gaze, blinks, brows and speech. Click again to stop. Choose **Level camera** to keep yaw and pitch. Hosted presets start off. Automatic handling of small tracking offsets and uneven lids requires the source patch.

### 1.15.0 · 原始面捕与稳定面捕对比 / Raw and stabilized camera input

[打开幻光 / Open Huanguang](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=manual&zoom=0.96) · [面捕预设 / Camera presets](plugins/camera.json) · [源码补丁 / Source patch](studio-patch/huanguang-1.15.patch)

![同一组模拟输入，上行 1.14，下行 1.15 稳定面捕 / Same simulated input, 1.14 above and 1.15 with Level camera below](logs/camera-1.15.jpg)

开启摄像头，面向正前方点击「校准」。在「扩展 → GitHub 仓库 → 扩展小插件 → 幻光面捕」选择一种模式，再点一次停止。  
Enable the camera and press **Zero** while looking straight ahead. Under **Extensions → GitHub Repo → Plugins & Add-ons → Huanguang camera**, select one preset. Press it again to stop. These JSON presets share Studio’s motion slot and remain off until selected.

| 预设 / Preset | 保留的动作 / Live motion |
| --- | --- |
| 稳定面捕 / Level camera | 转头、点头、视线和表情 / Yaw, pitch, gaze and expressions |
| 视线回中 / Center gaze | 转头、点头和表情 / Yaw, pitch and expressions |
| 正面面捕 / Front portrait | 眨眼、眉毛和说话 / Blinks, brows and speech |

三个预设均限制侧倾与身体位移。调整右鬓发避免遮眼，减小视线幅度，校正嘴形轴线，停用额外刘海阴影。自动同步眼睑与校准补偿需要源码补丁。  
All three presets suppress head roll, body rotation and translation. The rig moves the right temple lock away from the eye, reduces gaze travel, aligns mouth axes and disables the extra bangs shadow. Automatic lid matching and calibrated eye compensation require the patch.

### 1.14.0 · 正面与九轴对比 / Front view and nine head poses

[正面检查 / Neutral](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=manual&zoom=0.96) · [动态演示 / Demo](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=demo&zoom=0.96) · [九轴对比 / Nine poses](logs/nine-axis-1.14.jpg) · [源码补丁 / Source patch](studio-patch/huanguang-1.14.patch)

![左起为旧版、1.14 标准版、1.14 补丁版 / From left, previous rig, stock 1.14 and patched 1.14](logs/front-1.14.jpg)

**幻光角色包 / Huanguang rig**  
调整双眼在眼白内的位置，同步眼睑、星星眼、眉毛和嘴形。收小斜向转头时的网格偏移，调整上身与腰带位置，降低胸部、衣摆和抽绳的摆幅。  
Adjusted iris placement within both eyes, matched the eyelids and star overlays, and realigned the brows and mouth. Reduced diagonal head deformation, shifted the torso and waist ties toward the centerline and reduced bust, jacket and drawstring movement.

**幻光源码补丁 / Huanguang Studio patch**  
在线版使用角色包参数。自定义弹簧、视线回中与躯干锁定需应用补丁。演示模式会主动改变视线与身体角度，请用手动模式检查正面。  
The hosted site loads the rig. The new springs, linked gaze return and upright torso require the patch. Demo deliberately drives gaze and body angles. Use Manual to inspect the resting pose.

### 发束调整前后对比 / Hair motion comparison

保留分束与鬓角固定点，减小碎发与主发束之间的摆幅差。  
Reduced the difference in motion scales between bangs and wisps from 0.43 to 0.11 and between side locks and wisps from 0.25 to 0.10. Outer rear locks now use 0.53. Temple anchors, textures and 1.13.0 patch compatibility are unchanged.

[完整更新与测试记录 / Full update history and checks](logs/README.md) · [源码补丁 / Studio patches](studio-patch/README.md)

### 1.13.0 · 在线版与 VTube Studio 对比 / Hosted Studio vs. VTube Studio

[在线演示 / Launch demo](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&mode=demo&zoom=0.96) · [7 秒录像 / 7-second render](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/logs/showcase.mp4) · [极限姿势 / Stress poses](logs/stress.jpg)

**幻光个人测试 / Huanguang QA**  
沿用 1.13.0 绑定。使用所提供的原版 Studio 渲染器离线测试，非网站录屏。600×600、缩放 0.96 下，140 帧演示与 32 组极限输入均未触及画布边缘。极限姿势下肩线倾斜，耳罩与头发的相对位置仍需近看。  
The supplied stock renderer ran the demo equations at 60 simulation steps per second, sampling at 20 fps. All 140 frames and 32 additional pose combinations cleared the 600×600 canvas edges at 0.96 zoom. Stress inputs combined ±30° head angles, ±10° body X/Z, independent arm endpoints, eye closure and mouth opening. The shoulders tilt visibly. The lower 60 pixels show up to 3 px variation in the left silhouette edge across stress poses. Recheck foot placement and earcup contact at full resolution. The hosted package alone cannot install the custom elbow and upright controls.

**本地检查 / Local checks**  
安装 Pillow 后运行 `python preflight.py` 检查绑定。另行导出 Cubism 模型后运行 `python preflight.py "path/to/export"`。当前角色包不能直接在 VTS 中加载。  
With Pillow installed, run `python preflight.py` for the LangCore rig. Each rig uses 117 textures across 118 parts. The cheeks share a falloff map. Check for double contours when turning. For [VTube Studio](https://github.com/DenchiSoft/VTubeStudio/wiki/Loading-your-own-Models), create and export a Cubism rig separately. Pass its directory to the script to check references and physics. Then test tracking calibration, asymmetric blinks, mouth closure, elbow limits and physics recovery in VTS. File checks cannot validate parameter mappings or playback.

<!-- Future personal changes must build on the supplied langcore-source_2.zip source and preserve every reference.  后续更新保留首行双语对比及来源链接，更新记录仅收录幻光自己的迭代。 Keep the bilingual comparison and both source links first. Release notes cover Huanguang changes only. -->
