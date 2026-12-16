# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

## 幻光 1.21 与 1.20 对比 / Huanguang 1.21 vs. 1.20

[云端近景 / Cloud close-up](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=1.85&panY=-0.85) · [全身 / Full body](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0&char=huanguang&mode=manual&zoom=0.96) · [六秒面捕模拟 / 6 s tracking simulation](logs/camera-1.21.mp4)

幻光只保留原来的「正视」角色。沿用 1.20 的正面原画、颈部中线和静止姿势。在同一套绑定中加入小幅转头、点头与双眼同步移动，耳机继续隐藏。  
Huanguang keeps the original **Front** character, artwork, neck alignment and resting pose. The same rig now follows small turns, nods and shared gaze. The headset stays hidden.

| 项目 / Feature | 1.20 | 1.21 |
| --- | --- | --- |
| 角色 / Characters | 正视与转头 / Front and Motion | 仅正视 / Front only |
| 网页面捕 / Hosted camera | 正面预设固定头部与视线 / Locked direction and gaze | 保持水平，保留小幅动作 / Level head with limited movement |
| 源码补丁 / Source patch | 面捕时固定正面 / Fixed direction | 起始校准、限速、丢失后回中 / Startup calibration, speed limits and return on tracking loss |

**云端使用 / Using the hosted Studio**

1. 打开近景，开启九轴和物理。选择「自定义配件 → GitHub 仓库 → 幻光面捕 → 正视跟随」。重新加载后需再次选择。  
   Open the close-up, enable nine-axis motion and physics, then choose **Custom Accessories → GitHub Repo → Huanguang camera → Front camera follow** after each load.
2. 开启面捕，正对镜头按「校准」。试着轻轻转头、点头、眨眼和说话，再回到正面。  
   Start tracking, face the camera and press **Calibrate**. Turn slightly, nod, blink, speak and return to center.

网页载入绑定与面捕预设。自动校准和丢失追踪后的平滑回中需要[源码补丁](studio-patch/README.md)。  
The site loads the rig and preset. Automatic calibration and the custom return on signal loss require the [patched Studio build](studio-patch/README.md).

## 模型结构对比 / Rig comparison

| 项目 / Feature | 语核酱 / LangCore NB3 v3 | 幻光 / Huanguang 1.21.0 |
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

## 三视图与运行素材对比 / Design sheet vs. runtime art

[三视图原图 / Full-size PNG](characters/huanguang/reference/huanguang-three-view.png) · [运行绑定 / Rig](characters/huanguang/rig.json) · [角色配置 / Pack](characters/huanguang/pack.json)

![幻光正面、侧面、背面 / Huanguang front, profile and back](characters/huanguang/reference/huanguang-three-view.png)

根据原始立绘与正视渲染图，通过图像生成 API 制作。侧面、背面及遮挡处细节为推测，供后续绘制核对。三视图不参与渲染。  
Generated through the image API from the supplied full-body art and the Front render. The profile, back and hidden details are inferred design references. The rig continues to use the original layers.

[更新与验证 / Changes and checks](logs/README.md) · [源码与许可 / Source and license](studio-patch/README.md) · [清单 / Manifest](langcore.json)

<!-- Future personal changes must build on the supplied langcore-source_2.zip source and preserve every reference.  后续更新保留首行双语对比及来源链接，更新记录仅收录幻光自己的迭代。 Keep the bilingual comparison and both source links first. Release notes cover Huanguang changes only. -->
