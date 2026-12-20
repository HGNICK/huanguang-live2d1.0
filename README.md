# 幻光 · Huanguang Live2D

<img align="right" width="176" src="characters/huanguang/avatar.png" alt="幻光 · Huanguang">

**1.27.0**　[在线预览 / Open model](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual) · [面部近景 / Close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [动作演示 / Motion clip](logs/detail-motion-1.27.mp4)

幻光是一款为正面面捕设计的 Live2D 角色模型，拥有银白短发、玫粉发梢和蓝色眼睛。转头时，刘海、鬓发和后发会随动作依次回落。视线移动时，眼中的高光也会轻微偏移。

Huanguang is a front-facing Live2D character with a silver bob, rose-pink tips and blue eyes. Turn the head to see the fringe, side locks and back hair settle at different speeds. Move the gaze to see the reflections shift across the irises.

<br clear="right">

## 体验模型 / Try the model

1. 打开[面部近景](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual&zoom=1.85&panY=-0.85)，开启九轴与物理。先向一侧转头，再轻轻低头，观察远侧眼睛和发梢的变化。  
   Open the [close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) and enable nine-axis motion and physics. Turn to one side, then look down slightly. Watch the far eye narrow and the hair tips follow the turn.
2. 试试眨眼、单眼眨眼和星星眼，再切换 A、I、U、E、O 口型。  
   Try a blink, a wink and the starry-eye expression. Switch through the A, I, U, E and O mouth shapes.
3. 选择[全身视图](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual)，检查肩膀、短袖和手臂的联动。  
   Switch to [full body](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual) to see how the sleeves follow the shoulders and arms.

默认预览仅加载穿着服装的幻光。单独的[素体视图](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang-base&mode=manual)用于检查关节与站姿。  
The preview loads dressed Huanguang alone. The separate [mannequin view](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang-base&mode=manual) lets you inspect the joints and stance.

## 模型结构 / Model details

| 部位 / Area | 幻光 1.27.0 · Huanguang |
| --- | --- |
| 画布 / Canvas | 1000 × 1530 · 正视站姿 / Upright front pose |
| 部件 / Parts | 128 total · 111 dressed · 17 mannequin |
| 头发 / Hair | 51 meshes · 3 fixed bases · 24 locks · 24 fine strands |
| 头部 / Head | 九轴转向，颈根固定 / Nine-axis turns with a fixed neck anchor |
| 面部 / Face | 独立眼部高光与柔影 / Separate eye reflections and soft shadows |
| 手臂 / Arms | 本地补丁支持独立肘部控制 / Independent elbows with the local patch |

[清单 / Manifest](langcore.json) · [运行绑定 / Rig](characters/huanguang/rig.json) · [网格 / Grid](characters/huanguang/xy-grid.json) · [分层图 / Layer maps](logs/design.md) · [检查日志 / Tests](logs/README.md)

## 面捕与本地设置 / Tracking and local setup

如需「正视跟随」，请在 Studio 的 GitHub 仓库导入界面加载完整项目 `HGNICK/huanguang-live2d1.0`。单角色预览不含面捕插件。  
For **Front camera follow**, import the complete `HGNICK/huanguang-live2d1.0` project through Studio’s GitHub importer. The character-only preview omits the camera plugin.

1. 选择「幻光 · 正视」，开启九轴和物理。选择「自定义配件 → GitHub 仓库 → 幻光面捕 → 正视跟随」。重新加载后需再次选择。  
   Select **Huanguang Front**, enable nine-axis motion and physics, then choose **Custom Accessories → GitHub Repo → Huanguang camera → Front camera follow** after each load.
2. 开启面捕，正对镜头按「校准」。试着轻轻转头、点头、眨眼和说话，再回到正面。  
   Start tracking, face the camera and press **Zero**. Turn slightly, nod, blink, speak and return to center.

在线预览时请启用「正视跟随」以抑制侧倾和身体漂移。自动校准和丢失追踪后的平滑回中需要[源码补丁](studio-patch/README.md)。  
On the hosted site, enable Front camera follow to block camera roll and body translation. Automatic calibration and the custom return on signal loss require the [patched Studio build](studio-patch/README.md).

视频为本地补丁版模拟输入。网页直接使用角色包，未加载本地补丁。  
The motion clip uses scripted input in the patched local renderer. The hosted preview loads the character package without the local code patch.

## 版本与测试 / Releases and tests

[版本摘要 / Release summaries](logs/versions.md) · [1.27 发束与转头 / Strands and turns](logs/README.md#ribbons-1-27) · [九轴检查 / Projection checks](logs/README.md#projection-audit-1-27) · [1.27 补丁 / Studio patch](studio-patch/huanguang-1.27.patch)

<details>
<summary>版本索引 / All release notes</summary>

[逐版摘要与快照 / Summaries and snapshots for all 31 versions](logs/versions.md) · [1.22–1.24 图文存档 / Illustrated archive](logs/overview-1.22-1.24.md)

点版本号直达更新详情。Select a version to jump to its update notes.

| 阶段 / Focus | 版本详情 / Release details |
| --- | --- |
| 正视与分层 / Front rig | [1.27.0](logs/README.md#v1-27-0) · [1.26.0](logs/README.md#v1-26-0) · [1.25.0](logs/README.md#v1-25-0) · [1.24.0](logs/README.md#v1-24-0) · [1.23.0](logs/README.md#v1-23-0) · [1.22.0](logs/README.md#v1-22-0) · [1.21.0](logs/README.md#v1-21-0) |
| 面捕与表情 / Face | [1.20.0](logs/history-through-1.20.md#v1-20-0) · [1.19.0](logs/history-through-1.20.md#v1-19-0) · [1.18.0](logs/history-through-1.20.md#v1-18-0) · [1.17.0](logs/history-through-1.20.md#v1-17-0) · [1.16.0](logs/history-through-1.20.md#v1-16-0) · [1.15.0](logs/history-through-1.20.md#v1-15-0) · [1.14.0](logs/history-through-1.20.md#v1-14-0) |
| 姿态与物理 / Motion | [1.13.0](logs/history-through-1.20.md#v1-13-0) · [1.12.0](logs/history-through-1.20.md#v1-12-0) · [1.11.0](logs/history-through-1.20.md#v1-11-0) · [1.10.0](logs/history-through-1.20.md#v1-10-0) · [1.9.0](logs/history-through-1.20.md#v1-9-0) · [1.8.0](logs/history-through-1.20.md#v1-8-0) · [1.7.0](logs/history-through-1.20.md#v1-7-0) · [1.6.0](logs/history-through-1.20.md#v1-6-0) |
| 角色包 / Artwork | [1.5.0](logs/history-through-1.20.md#v1-5-0) · [1.4.0](logs/history-through-1.20.md#v1-4-0) · [1.3.0](logs/history-through-1.20.md#v1-3-0) · [1.2.1](logs/history-through-1.20.md#v1-2-1) · [1.2.0](logs/history-through-1.20.md#v1-2-0) · [1.1.2](logs/history-through-1.20.md#v1-1-2) · [1.1.1](logs/history-through-1.20.md#v1-1-1) · [1.1.0](logs/history-through-1.20.md#v1-1-0) · [1.0.0](logs/history-through-1.20.md#v1-0-0) |

</details>

## 来源与署名 / Sources and credits

[语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

[源码与许可 / Source and license](studio-patch/README.md)

## 模型结构对比 / Rig comparison

| 项目 / Feature | 语核酱 / LangCore NB3 v3 | 幻光 / Huanguang 1.27.0 |
| --- | --- | --- |
| 画布 / Canvas | 864 × 1152 | 1000 × 1530 |
| 总部件 / Parts | 47 | 128 |
| 头发 / Hair sections | 5 | 51 |
| 后发 / Back hair | 单片变形 / One warped mesh | 底层、八束及八细束 / Base, eight locks and eight filaments |
| 前发与侧发 / Front and sides | 刘海、两侧发与呆毛 / Fringe, two side locks and crown tuft | 前发与中发各十七片 / Seventeen each in the fringe and temples |
| 显式绑定 / Explicit grip bindings | 0 | 74 |
| 九轴网格 / Nine-axis grids | 未单独配置 / No explicit grids | 分组变形，发束共用头顶 / Group grids and a common crown |

对比基于提供的源码包 `langcore-source_2.zip`，内含 Studio 1.0.0 和模型 `3.0.0-commercial-nb3-full`。语核酱的呆毛有单独的弹簧。幻光的发束共用前、侧、后三组弹簧，同组发束的摆幅可以不同。  
The supplied archive contains Studio 1.0.0 and model `3.0.0-commercial-nb3-full`. LangCore has a dedicated crown-tuft spring. Huanguang uses shared front, side and rear spring channels with different motion scales per lock.

## 幻光历次更新对比 / Huanguang comparisons

<details>
<summary>幻光 1.27 发束与面部透视对比 / Huanguang fringe and face perspective</summary>

[仅加载幻光 / Character only](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [分层与测试 / Layers and tests](logs/README.md#ribbons-1-27)

在线预览仅载入幻光正视角色，不载入素体或面捕插件。上排为上次更新，下排为本次更新。保留银白短发、粉色发尾、蓝眼睛和原有服装。刘海内的细束单独摆动，斜向转头时远眼收窄，鼻尖、嘴唇和下巴的位移各不相同。  
The character-only preview loads dressed Huanguang without the mannequin or camera plugin. The lower row shows the updated fringe and diagonal turns. Huanguang retains the silver bob, pink tips, blue eyes and outfit. Fine strands move with their locks, while the nose leads the lips and chin through a turn.

![幻光正视与斜向转头 / Huanguang front and diagonal turns](logs/ribbons-1.27.webp)

</details>

<details>
<summary>幻光 1.27 柔影与面捕对比 / Huanguang 1.27 shading and capture</summary>

[在线近景 / Studio](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [柔影开关 / Shading comparison](logs/shading-1.27.webp) · [动作 / Motion](logs/detail-motion-1.27.mp4) · [更新与验证 / Notes and tests](logs/README.md#detail-1-27)

![幻光发丝、眼部高光与眨眼对比 / Hair detail, eye reflections and blink response](logs/detail-1.27.webp)

</details>

<details>
<summary>幻光 1.27 头部转向对比 / Huanguang 1.27 head turns</summary>

[近景 / Close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [头部制作与验证 / Head workflow and tests](logs/README.md#head-1-27)

![幻光头部转向对比 / Huanguang head turns](logs/head-1.27.webp)

</details>

<details>
<summary>幻光发束对比 / Huanguang hair comparison</summary>

[1.27.0 记录与测试 / Notes and tests](logs/README.md#v1-27-0) · [十五个头位 / Fifteen poses](logs/hair-turns-1.27.webp) · [动作预览 / Motion](logs/motion-1.27.mp4) · [1.27 补丁 / Studio patch](studio-patch/huanguang-1.27.patch)

![幻光发束对比 / Huanguang hair comparison](logs/hair-1.27.webp)

</details>

<details>
<summary>幻光正视与素体对比 / Dressed front and mannequin</summary>

[正视 / Front](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual) · [素体 / Mannequin](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang-base&mode=manual) · [1.26.0 记录与测试 / Notes and tests](logs/README.md#v1-26-0) · [源码补丁 / Studio patch](studio-patch/README.md)

默认显示服装。选择「幻光 · 素体」单独查看十七片关节模型。网页端请开启九轴和正视跟随，独立肘部控制需要本地补丁。  
Front opens dressed. Select **Huanguang · Mannequin** for the 17-piece base. Enable nine-axis motion and Front camera follow on the hosted site. Independent elbows require the local patch.

![正视、素体与叠加 / Front, mannequin, overlap and default](logs/base-1.26.webp)

</details>

<details>
<summary>幻光改动与渲染对比 / What changed in Huanguang (1.24–1.25)</summary>

幻光使用一套正视绑定。颈根与躯干中线位于 X = 500，耳机素材仅存档。以下截图均为幻光，左栏为 1.24，右栏为 1.25。<br>
Huanguang uses one Front rig. The neck and torso share the X = 500 centerline. The headphones are archived separately. Both columns show Huanguang, with 1.24 on the left and 1.25 on the right.

[在线近景 / Studio](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@huanguang-only&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [模拟动作 / Motion](logs/motion-1.25.mp4) · [袖口 / Sleeves](logs/sleeves-1.25.webp) · [九点与镜像 / Head turns](logs/turns-1.25.webp) · [检查记录 / Tests](logs/README.md) · [1.24](https://github.com/HGNICK/huanguang-live2d1.0/blob/9acf1d3ec547022bd6a9ececb5409b4ca1bfd48e/README.md)

### 发顶与发梢 / Crown and tips

后发原图带有第二层刘海和两对翘起的发梢。现在前发决定发顶轮廓，鬓发与后发共用定位。相同镜头下，发顶至眼线的距离从 313 缩至 286 像素，双眼位置保持不变。  
A second fringe and two pairs of stray tips were painted into the rear texture. The front layer now defines the crown. With the camera fixed, the crown moved 27 pixels closer to the eyes, an 8.6% reduction. The eye positions stayed the same.

![正面与斜向转头时的发顶和发梢 / The crown and ends of the bob at three matched angles](logs/hair-1.25.webp)

每组一片底层和八束可动发束。细发丝随所属发束移动。补丁让每束两侧在回弹时略有差异。  
Each row has a base and eight movable locks. Individual painted strands follow their lock. The optional patch lets the edges of a lock settle at slightly different rates.

[前发 / Front](characters/huanguang/reference/forelocks-xy.webp) · [中发 / Temples](characters/huanguang/reference/side-xy.webp) · [后发 / Back](characters/huanguang/reference/back-xy.webp) · [分层与来源 / Construction](characters/huanguang/parts/README.md)

### 短袖与翻领 / Sleeves and lapels

短袖与卷边现在盖住翻领，肩部连接兜帽，袖套覆盖肘部接缝。静止时被翻领挡住的袖子采样从 1,995 降到 0。  
Short sleeves and rolled cuffs now overlap the lapels. The shoulders blend into the hood and the forearm bands cover the elbow joins. At rest, the number of obstructed sleeve pixels in the overlap test fell from 1,995 to zero.

![静止、左臂抬起、右臂抬起 / Sleeve overlap at rest and with each arm raised](logs/sleeves-1.25.webp)

### 头部与服装 / Head motion and clothing

九轴转头时颈根保持固定，远眼随转角缩窄。躯干与衣物拆为八片。正视原画仅支持有限侧转。  
The neck stays centered as the far eye narrows during turns. Eight meshes separate the torso and clothing. The front illustration supports partial turns. The outer views in the [15-pose study](logs/turns-1.25.webp) show the turn limit.

[站姿 / Stance](characters/huanguang/reference/body-xy.webp) · [躯干 / Torso](characters/huanguang/reference/torso-xy.webp) · [运行绑定 / Rig](characters/huanguang/rig.json) · [网格 / Grid](characters/huanguang/xy-grid.json) · [清单 / Manifest](langcore.json)

</details>

<!-- Keep the model introduction first. Preserve attribution, all source links and the supplied langcore-source_2.zip baseline. Release notes cover Huanguang changes only. -->
