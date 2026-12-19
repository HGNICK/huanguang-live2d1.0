# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

## 幻光 1.25 与 1.24 对比 / Huanguang 1.25 vs. 1.24

[在线近景 / Studio](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [模拟动作 / Motion](logs/motion-1.25.mp4) · [袖口 / Sleeves](logs/sleeves-1.25.webp) · [九点与镜像 / Head turns](logs/turns-1.25.webp) · [检查记录 / Tests](logs/README.md) · [1.24](https://github.com/HGNICK/huanguang-live2d1.0/blob/9acf1d3ec547022bd6a9ececb5409b4ca1bfd48e/README.md)

- **发顶与短发 / Crown and bob**　减少重复的顶发，去掉两侧横向翘起的碎发，保留银白到粉色的渐变与短发长度。正面同一镜头下，发顶至眼线的距离缩短约 8.6%。  
  The rear layer now sits under a single crown. The silver-to-pink bob keeps its length, with tapered inward tips and a smoother outline. The crown-to-eye distance fell by about 8.6% in the same neutral camera view.
- **发丝与动态 / Strands and motion**　前、中、后发共用发根定位。24 束独立摆动，细丝跟随各自发束。  
  All 27 hair meshes share one crown transform. Fine painted strands follow 24 movable locks. The [Studio patch](studio-patch/README.md) adds a small difference in how the edges of each lock settle.
- **短袖与翻领 / Cuffs and lapels**　短袖与卷边盖在翻领上，肩头柔和衔接，前臂袖口仍遮住肘部接缝。  
  The short sleeves and rolled cuffs overlap the jacket. A soft shoulder join blends into the hood. The forearm bands cover the elbow joins.

![同一角度的短发对比 / Matched head angles](logs/hair-1.25.webp)

仅一个正面角色，耳机仍关闭。在线面捕时启用九轴和物理，选择「自定义配件 → GitHub 仓库 → 幻光面捕 → 正视跟随」，正视镜头后校准。  
The single Front model keeps the headset off. For tracking in Studio, enable nine-axis motion and physics. Choose **Custom Accessories → GitHub Repo → Huanguang camera → Front camera follow**, then face the camera and press **Zero**.

[前发 / Front](characters/huanguang/reference/forelocks-xy.webp) · [中发 / Temples](characters/huanguang/reference/side-xy.webp) · [后发 / Back](characters/huanguang/reference/back-xy.webp) · [分层与来源 / Construction](characters/huanguang/parts/README.md)

## 幻光 1.24 与 1.23 对比 / Huanguang 1.24 vs. 1.23 (archive)

[九点与镜像 / Nine views and mirrored turns](logs/turns-1.24.webp) · [在线近景 / Studio close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [六种眼形 / Blink study](logs/eyes-1.24.webp) · [外套检查 / Jacket study](logs/skin-1.24.webp) · [模拟动作 / Simulated motion](logs/motion-1.24.mp4) · [1.23](https://github.com/HGNICK/huanguang-live2d1.0/tree/4f8250baea7e2cfaa1a3e679d0683d1c39fd5faf)

仅保留一个正视角色，中心线 X = 500，耳机保持关闭。  
One Front rig remains centered on X = 500. The headset stays off.

| 部位 / Area | 1.23 | 1.24 |
| --- | --- | --- |
| 头部 / Head | 正面平移 / Front-view offsets | 颈根固定，远眼缩窄，抬头时下颌展开 / Fixed neck, far-eye foreshortening and a longer visible jaw on upward pitch |
| 脸型 / Face | 下颌转折明显 / Angular jaw | 脸颊柔和收窄，圆润下巴，鼻尖微光 / Cheeks taper into a softer chin with a small nose highlight |
| 眼睛 / Eyes | 闭眼时偶有蓝边 / Residual blue in recorded blinks | 弧形眼线、双高光、左右共用开合曲线 / Tapered lashes, paired glints and mirrored lid curves |
| 短发 / Bob | 27 片 / 27 pieces | 保留轮廓与发色，细化鬓角与刘海光泽 / Same cut and silver-pink palette with tapered temple locks and broken highlights |
| 躯干 / Torso | 六片 / Six meshes | [八片 / Eight meshes](characters/huanguang/reference/torso-xy.webp) · 两侧皮肤与腰腹分离，保留圆片轮廓 / Separate skin meshes on each side retain the original fitted panels |
| 外套 / Jacket | 抬臂时露出背景 / Gaps during arm raises | 内衬延伸至翻领下，遮挡处补绘并连接袖口 / Extended lining under both lapels and rebuilt hidden arm sections up to the cuffs |

![幻光九点与镜像对比 / Head poses and mirrored turns](logs/turns-1.24.webp)

图中三排为抬头、平视、低头。由中央向右为正面、斜侧、最大转向，左侧为镜像验证。±30 是控制参数，正视贴图只展示有限的转向。  
The center and right columns follow the supplied diagram at three elevations. The left columns test the mirrored poses. ±30 are Studio inputs. The single front illustration supports a partial turn at the outer columns. A true profile would need additional side artwork.

**面捕 / Camera**  
网页重新加载后，在自定义配件中启用正视跟随，正对镜头按 Zero。补丁版另含联动眨眼、独立回弹和呼吸同步。  
After reloading Studio, choose **Custom Accessories → GitHub Repo → Huanguang camera → Front camera follow**. Face the camera and press **Zero**. The [source patch](studio-patch/README.md) adds blink coordination, independent springs and synchronized breathing. The motion study uses that build.

[分层说明 / Construction](characters/huanguang/parts/README.md) · [测试结果 / Checks](logs/README.md) · [绑定 / Rig](characters/huanguang/rig.json) · [坐标 / Grid](characters/huanguang/xy-grid.json)

![眼部对比 / Eyelid comparison](logs/eyes-1.24.webp)

## 幻光 1.23 与 1.22 对比 / Huanguang 1.23 vs. 1.22 (archive)

[在线检查 / Open Studio](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [模拟动作 / Motion study](logs/motion-1.23.mp4) · [双眼 / Eye study](logs/eyes-1.23.webp) · [检查结果 / Checks](logs/README.md) · [1.22 原版 / Previous release](https://github.com/HGNICK/huanguang-live2d1.0/tree/57d7c3bbfc250e2209e144926bc15e1dc897f70f)

保留单一正视角色和 X = 500 中线。耳机默认关闭。以下文件可分别下载，R 和 L 按角色自身区分。  
Front remains the only character, centered at X = 500. Headphones stay off. R and L refer to the character’s own sides.

| 部位 / Area | 1.22 | 1.23 |
| --- | --- | --- |
| 躯干 / Torso | 衣物与身体合为一层 / One combined layer | [六个部件 / Six meshes](https://github.com/HGNICK/huanguang-live2d1.0/blob/4f8250baea7e2cfaa1a3e679d0683d1c39fd5faf/characters/huanguang/reference/torso-xy.webp) · [右圆片 / R panel](characters/huanguang/reference/panel-R.png) · [左圆片 / L panel](characters/huanguang/reference/panel-L.png) |
| 皮肤与手臂 / Skin and arms | 袖内有截边 / Cropped under sleeves | 补全两肩与肘部，领口两侧羽化 6 像素 / Rebuilt hidden shoulders and elbows with six-pixel feathers at both neckline cuts |
| 头发 / Hair | 21 片 / 21 meshes | [前 / Front](characters/huanguang/reference/forelocks-xy.webp) · [中 / Middle](characters/huanguang/reference/side-xy.webp) · [后 / Back](characters/huanguang/reference/back-xy.webp) · 每组底层加八束 / One base and eight locks per row |
| 眼部 / Eyes | 虹膜与瞳孔分离 / Separate pupil and ring | 完整虹膜、对称眼睑和统一遮罩 / Solid iris discs and mirrored lids share a single aperture design |
| 绑定 / Rig | 123 片 / 123 parts | [128 片，127 片启用 / 128 parts, 127 enabled](characters/huanguang/rig.json) · [坐标 / Grid](characters/huanguang/xy-grid.json) |

![躯干与衣物 / Torso and fitted garment](https://github.com/HGNICK/huanguang-live2d1.0/blob/4f8250baea7e2cfaa1a3e679d0683d1c39fd5faf/characters/huanguang/reference/torso-xy.webp)

网页读取角色与面捕预设。分束延迟、双侧独立回弹和失去追踪时的回中逻辑需要[源码补丁](studio-patch/README.md)。  
The hosted Studio loads the rig and the camera preset. The [Studio patch](studio-patch/README.md) adds staggered hair response, left and right chest springs and recovery after tracking loss. The video shows this build using simulated inputs.

## 幻光 1.22 与 1.21 对比（历史） / Huanguang 1.22 vs. 1.21 (archive)

[全身检查 / Full body](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=0.96) · [前发近景 / Hair close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [坐标数据 / X–Y data](characters/huanguang/xy-grid.json) · [验证记录 / Checks](logs/README.md)

保留唯一的正视角色。中线设为 X = 500，鞋底位于 Y = 1502。耳机为独立头部配件，默认隐藏。  
One Front character. The centerline is X = 500 and both soles meet Y = 1502. Headphones are a separate head accessory and remain hidden.

| 项目 / Feature | 1.21 | 1.22 |
| --- | --- | --- |
| 前发 / Fringe | 4 片 / 4 pieces | 1 片顶发底层与 8 束刘海 / 1 crown and 8 locks |
| 站姿 / Stance | 颈部 X = 504 / Neck at X = 504 | 身体两侧关节在中线两边等距、等高 / Paired joints are level and equidistant from center |
| 耳机 / Headphones | 头部图层 / Head layer | `group: accessory` · `attach: head` |
| 绑定 / Rig | 118 个部件 / 118 parts | 123 个部件，122 个启用 / 123 parts, 122 enabled |

## 云端与本地控制对比 / Hosted vs. local controls

1. 打开近景，开启九轴和物理。选择「自定义配件 → GitHub 仓库 → 幻光面捕 → 正视跟随」。重新加载后需再次选择。  
   Open the close-up, enable nine-axis motion and physics, then choose **Custom Accessories → GitHub Repo → Huanguang camera → Front camera follow** after each load.
2. 开启面捕，正对镜头按「校准」。试着轻轻转头、点头、眨眼和说话，再回到正面。  
   Start tracking, face the camera and press **Zero**. Turn slightly, nod, blink, speak and return to center.

在线预览时请启用「正视跟随」以抑制侧倾和身体漂移。自动校准和丢失追踪后的平滑回中需要[源码补丁](studio-patch/README.md)。  
On the hosted site, enable Front camera follow to block camera roll and body translation. Automatic calibration and the custom return on signal loss require the [patched Studio build](studio-patch/README.md).

## 前发设计与实际拆分对比 / Hair concept vs. rigged cuts

图示格式参考所提供的《桃祈 · 前发拆分图》。[RouteK 概念图](characters/huanguang/reference/hair-study-routek.webp) 沿用了样例上的尺寸标注。下图为幻光实际分层，采用 640 × 600 像素的前发贴图，根点和轴心以模型画布坐标表示。  
The supplied *Taoqi · Front Hair Breakdown* informed the layout and numbering. The [RouteK study](characters/huanguang/reference/hair-study-routek.webp) retained the example’s size label. The diagram below uses Huanguang’s actual 640 × 600 fringe textures. The pivot and root coordinates are in model space.

![前发拆分图 / Nine front hair layers](characters/huanguang/reference/forelocks-xy.webp)

## 正面坐标与实际站姿对比 / Bind points vs. standing pose

![站姿与关节坐标 / Front pose with X–Y joints](characters/huanguang/reference/body-xy.webp)

坐标原点在左上角，X 向右，Y 向下。图中按画面分左右，文件名按角色自身分左右。  
Coordinates start at the top left. X increases to the right and Y increases downwards. The diagrams use screen directions. Layer IDs use the character’s left and right.

## 模型结构对比 / Rig comparison

| 项目 / Feature | 语核酱 / LangCore NB3 v3 | 幻光 / Huanguang 1.25.0 |
| --- | --- | --- |
| 画布 / Canvas | 864 × 1152 | 1000 × 1530 |
| 总部件 / Parts | 47 | 128 |
| 头发 / Hair sections | 5 | 27 |
| 后发 / Back hair | 单片变形 / One warped mesh | 底层与八束 / Base and eight locks |
| 前发与侧发 / Front and sides | 刘海、两侧发与呆毛 / Fringe, two side locks and crown tuft | 九片前发、九片中发 / Nine front and nine temple sections |
| 显式绑定 / Explicit grip bindings | 0 | 75 |
| 九轴网格 / Nine-axis grids | 未单独配置 / No explicit grids | 分组变形，发束共用头顶 / Group grids and a common crown |

对比基于提供的源码包 `langcore-source_2.zip`，内含 Studio 1.0.0 和模型 `3.0.0-commercial-nb3-full`。语核酱的呆毛有单独的弹簧。幻光的发束共用前、侧、后三组弹簧，同组发束的摆幅可以不同。  
The supplied archive contains Studio 1.0.0 and model `3.0.0-commercial-nb3-full`. LangCore has a dedicated crown-tuft spring. Huanguang uses shared front, side and rear spring channels with different motion scales per lock.

## 三视图与运行素材对比 / Design sheet vs. runtime art

[三视图原图 / Full-size PNG](characters/huanguang/reference/huanguang-three-view.png) · [运行绑定 / Rig](characters/huanguang/rig.json) · [角色配置 / Pack](characters/huanguang/pack.json)

![幻光正面、侧面、背面 / Huanguang front, profile and back](characters/huanguang/reference/huanguang-three-view.png)

根据原始立绘与正视渲染图，通过图像生成 API 制作。侧面、背面及遮挡处细节为推测，供后续绘制核对。三视图不参与渲染。  
Generated through the image API from the supplied full-body art and the Front render. The profile, back and hidden details are inferred design references. The rig uses Huanguang’s Front artwork and its registered repair layers.

[更新与验证 / Changes and checks](logs/README.md) · [源码与许可 / Source and license](studio-patch/README.md) · [清单 / Manifest](langcore.json)

<!-- Future personal changes must build on the supplied langcore-source_2.zip source and preserve every reference.  后续更新保留首行双语对比及来源链接，更新记录仅收录幻光自己的迭代。 Keep the bilingual comparison and both source links first. Release notes cover Huanguang changes only. -->
