# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

[返回主页 / Home](../README.md) · [版本索引 / Versions](versions.md)

历史说明中的在线入口和相对路径指向当前角色。旧版文件见版本索引的快照。  
Live previews and relative asset links open the current character. Use the version index for historical snapshots.

<a name="overview-1-24"></a>

## 幻光 1.24 与 1.23 对比 / Huanguang 1.24 vs. 1.23 (archive)

[九点与镜像 / Nine views and mirrored turns](turns-1.24.webp) · [在线近景 / Studio close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [六种眼形 / Blink study](eyes-1.24.webp) · [外套检查 / Jacket study](skin-1.24.webp) · [模拟动作 / Simulated motion](motion-1.24.mp4) · [1.23](https://github.com/HGNICK/huanguang-live2d1.0/tree/4f8250baea7e2cfaa1a3e679d0683d1c39fd5faf)

仅保留一个正视角色，中心线 X = 500，耳机保持关闭。  
One Front rig remains centered on X = 500. The headset stays off.

| 部位 / Area | 1.23 | 1.24 |
| --- | --- | --- |
| 头部 / Head | 正面平移 / Front-view offsets | 颈根固定，远眼缩窄，抬头时下颌展开 / Fixed neck, far-eye foreshortening and a longer visible jaw on upward pitch |
| 脸型 / Face | 下颌转折明显 / Angular jaw | 脸颊柔和收窄，圆润下巴，鼻尖微光 / Cheeks taper into a softer chin with a small nose highlight |
| 眼睛 / Eyes | 闭眼时偶有蓝边 / Residual blue in recorded blinks | 弧形眼线、双高光、左右共用开合曲线 / Tapered lashes, paired glints and mirrored lid curves |
| 短发 / Bob | 27 片 / 27 pieces | 保留轮廓与发色，细化鬓角与刘海光泽 / Same cut and silver-pink palette with tapered temple locks and broken highlights |
| 躯干 / Torso | 六片 / Six meshes | [八片 / Eight meshes](../characters/huanguang/reference/torso-xy.webp) · 两侧皮肤与腰腹分离，保留圆片轮廓 / Separate skin meshes on each side retain the original fitted panels |
| 外套 / Jacket | 抬臂时露出背景 / Gaps during arm raises | 内衬延伸至翻领下，遮挡处补绘并连接袖口 / Extended lining under both lapels and rebuilt hidden arm sections up to the cuffs |

![幻光九点与镜像对比 / Head poses and mirrored turns](turns-1.24.webp)

图中三排为抬头、平视、低头。由中央向右为正面、斜侧、最大转向，左侧为镜像验证。±30 是控制参数，正视贴图只展示有限的转向。  
The center and right columns follow the supplied diagram at three elevations. The left columns test the mirrored poses. ±30 are Studio inputs. The single front illustration supports a partial turn at the outer columns. A true profile would need additional side artwork.

**面捕 / Camera**  
网页重新加载后，在自定义配件中启用正视跟随，正对镜头按 Zero。补丁版另含联动眨眼、独立回弹和呼吸同步。  
After reloading Studio, choose **Custom Accessories → GitHub Repo → Huanguang camera → Front camera follow**. Face the camera and press **Zero**. The [source patch](../studio-patch/README.md) adds blink coordination, independent springs and synchronized breathing. The motion study uses that build.

[分层说明 / Construction](../characters/huanguang/parts/README.md) · [测试结果 / Checks](README.md) · [绑定 / Rig](../characters/huanguang/rig.json) · [坐标 / Grid](../characters/huanguang/xy-grid.json)

![眼部对比 / Eyelid comparison](eyes-1.24.webp)

<a name="overview-1-23"></a>

## 幻光 1.23 与 1.22 对比 / Huanguang 1.23 vs. 1.22 (archive)

[在线检查 / Open Studio](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [模拟动作 / Motion study](motion-1.23.mp4) · [双眼 / Eye study](eyes-1.23.webp) · [检查结果 / Checks](README.md) · [1.22 原版 / Previous release](https://github.com/HGNICK/huanguang-live2d1.0/tree/57d7c3bbfc250e2209e144926bc15e1dc897f70f)

保留单一正视角色和 X = 500 中线。耳机默认关闭。以下文件可分别下载，R 和 L 按角色自身区分。  
Front remains the only character, centered at X = 500. Headphones stay off. R and L refer to the character’s own sides.

| 部位 / Area | 1.22 | 1.23 |
| --- | --- | --- |
| 躯干 / Torso | 衣物与身体合为一层 / One combined layer | [六个部件 / Six meshes](https://github.com/HGNICK/huanguang-live2d1.0/blob/4f8250baea7e2cfaa1a3e679d0683d1c39fd5faf/characters/huanguang/reference/torso-xy.webp) · [右圆片 / R panel](../characters/huanguang/reference/panel-R.png) · [左圆片 / L panel](../characters/huanguang/reference/panel-L.png) |
| 皮肤与手臂 / Skin and arms | 袖内有截边 / Cropped under sleeves | 补全两肩与肘部，领口两侧羽化 6 像素 / Rebuilt hidden shoulders and elbows with six-pixel feathers at both neckline cuts |
| 头发 / Hair | 21 片 / 21 meshes | [前 / Front](../characters/huanguang/reference/forelocks-xy.webp) · [中 / Middle](../characters/huanguang/reference/side-xy.webp) · [后 / Back](../characters/huanguang/reference/back-xy.webp) · 每组底层加八束 / One base and eight locks per row |
| 眼部 / Eyes | 虹膜与瞳孔分离 / Separate pupil and ring | 完整虹膜、对称眼睑和统一遮罩 / Solid iris discs and mirrored lids share a single aperture design |
| 绑定 / Rig | 123 片 / 123 parts | [128 片，127 片启用 / 128 parts, 127 enabled](../characters/huanguang/rig.json) · [坐标 / Grid](../characters/huanguang/xy-grid.json) |

![躯干与衣物 / Torso and fitted garment](https://github.com/HGNICK/huanguang-live2d1.0/blob/4f8250baea7e2cfaa1a3e679d0683d1c39fd5faf/characters/huanguang/reference/torso-xy.webp)

网页读取角色与面捕预设。分束延迟、双侧独立回弹和失去追踪时的回中逻辑需要[源码补丁](../studio-patch/README.md)。  
The hosted Studio loads the rig and the camera preset. The [Studio patch](../studio-patch/README.md) adds staggered hair response, left and right chest springs and recovery after tracking loss. The video shows this build using simulated inputs.

<a name="overview-1-22"></a>

## 幻光 1.22 与 1.21 对比（历史） / Huanguang 1.22 vs. 1.21 (archive)

[全身检查 / Full body](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=0.96) · [前发近景 / Hair close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [坐标数据 / X–Y data](../characters/huanguang/xy-grid.json) · [验证记录 / Checks](README.md)

保留唯一的正视角色。中线设为 X = 500，鞋底位于 Y = 1502。耳机为独立头部配件，默认隐藏。  
One Front character. The centerline is X = 500 and both soles meet Y = 1502. Headphones are a separate head accessory and remain hidden.

| 项目 / Feature | 1.21 | 1.22 |
| --- | --- | --- |
| 前发 / Fringe | 4 片 / 4 pieces | 1 片顶发底层与 8 束刘海 / 1 crown and 8 locks |
| 站姿 / Stance | 颈部 X = 504 / Neck at X = 504 | 身体两侧关节在中线两边等距、等高 / Paired joints are level and equidistant from center |
| 耳机 / Headphones | 头部图层 / Head layer | `group: accessory` · `attach: head` |
| 绑定 / Rig | 118 个部件 / 118 parts | 123 个部件，122 个启用 / 123 parts, 122 enabled |

<!-- Future personal changes must build on the supplied langcore-source_2.zip source and preserve every reference.  后续更新保留首行双语对比及来源链接，更新记录仅收录幻光自己的迭代。 Keep the bilingual comparison and both source links first. Release notes cover Huanguang changes only. -->
