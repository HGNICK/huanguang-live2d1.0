# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

## 幻光 1.25 与 1.24 头发及衣袖对比 / Hair and sleeves in 1.25 vs. 1.24

[本次生成素材 / RouteK sheet](../source/routek-hair-1.25.png) · [绑定 / Rig](../rig.json) · [坐标 / Grid](../xy-grid.json) · [1.24 原说明 / Previous notes](https://github.com/HGNICK/huanguang-live2d1.0/blob/9acf1d3ec547022bd6a9ececb5409b4ca1bfd48e/characters/huanguang/parts/README.md)

先按双眼与下巴校正参考图倾角，再借鉴短发收尖与高光走向。保留幻光的银粉配色与原有短发轮廓。  
A three-point alignment leveled the reference eyes and placed the chin below their midpoint before the style study. The supplied example informed tip direction and highlight placement. Huanguang keeps its silver-pink palette and short cut.

- 后发原图也画了刘海与两组外翘短束。重设后发上缘与轮廓遮罩，将唯一发顶交给前发。  
  The old rear texture included a second fringe and two pairs of outward tufts. The new mask recesses the rear layer and leaves the crown with the front row.
- 前、中、后各九片，每片贴图 640 × 600。三组共用头顶，固定底片与可动发束分开。细丝跟随发束网格。  
  Each row has a base and eight movable locks at 640 × 600 texels per mesh. Fine highlight and shadow paths run along each lock. The rig keeps 128 parts. Individual painted filaments share the motion of the lock they belong to.
- [右袖 / Right](detail/arm_R.png) 与 [左袖 / Left](detail/arm_L.png) 连同卷边和上臂在衣襟前，前臂袖口在上臂前。  
  The short sleeve, turned cuff and upper arm are drawn in front of the lapels. The forearm band stays above them. Only the shoulder cap fades into the hood.

## 幻光 1.24 与 1.23 分层对比 / Huanguang 1.24 vs. 1.23 construction

[八片定位图 / Eight meshes](../reference/torso-xy.webp) · [坐标 / XY](../xy-grid.json) · [本次 RouteK 参考 / RouteK study](../source/routek-1.24.png) · [验证 / Measurements](../../../logs/seams-1.24.csv)

- [右侧 / R](detail/body_chest_R_skin.png) 与 [左侧 / L](detail/body_chest_L_skin.png) 各自从 [对位原图 / Source](detail/torso-bind.png) 取色。两侧皮肤与颈部、腹部分开，上下交界各羽化六个原图像素。  
  Both skin layers use the aligned source colors. They overlap the neck and abdomen through six-pixel alpha ramps at native resolution. The shirt covers the central area.
- [右圆片 / R](../reference/panel-R.png) 与 [左圆片 / L](../reference/panel-L.png) 沿用原轮廓。左右皮肤、左右支撑片、上衣、领口内衬、腹部和短裤各自绑定。  
  Each fitted support keeps its 1.23 contour. The two skin meshes, two supports, shirt, neck and lining, abdomen and shorts have separate bindings.
- 保留 1.23 手臂补绘，肩部和肘部按遮挡轮廓延展，袖口固定在 (346, 499) 和 (654, 499)。鞋头与鞋面合并，保持 128 片。  
  Hidden arm areas were inferred from the 1.23 repair atlas. Sleeve joins use the two grid points above. Each toe cap now travels with its shoe upper, leaving room for both skin meshes within 128 layers.
- 本次参考图用于鬓角及高光，保留三组共 27 片短发，耳机关闭。  
  The new study guides the temple locks and highlights. All three hair rows keep their original roots and the headset remains hidden.

## 幻光 1.23 原始素材与补绘对比 / Huanguang 1.23 source and reconstruction

[原始对位图 / Aligned torso](detail/torso-bind.png) · [部件索引 / Torso map](https://github.com/HGNICK/huanguang-live2d1.0/blob/4f8250baea7e2cfaa1a3e679d0683d1c39fd5faf/characters/huanguang/reference/torso-xy.webp) · [补绘图 / Repair atlas](../source/routek-panels-1.23.png) · [发型参考 / Hair atlas](../source/routek-1.23.jpg) · [虹膜参考 / Iris](../source/routek-iris-1.23.jpg)

下表按角色自身分左右。两片保留 API 原始轮廓，运行贴图在顶部增加透明区域，用于连到原来的颈部固定点。  
The table uses character sides. The runtime textures add a transparent strip above both API cutouts so the original neck grip stays within each mesh.

| 部件 / Part | 角色右侧 / Right | 角色左侧 / Left |
| --- | --- | --- |
| 圆片 / Full disc | [R](../reference/panel-R.png) | [L](../reference/panel-L.png) |
| 绑定圆片 / Bound disc | [R](detail/body_chest_R.png) | [L](detail/body_chest_L.png) |
| 肩袖 / Shoulder and sleeve | [R](detail/arm_R.png) | [L](detail/arm_L.png) |
| 翻边 / Fold | [R](detail/arm_R_fold.png) | [L](detail/arm_L_fold.png) |
| 上臂 / Arm to elbow | [R](detail/arm_R_upper_arm.png) | [L](detail/arm_L_upper_arm.png) |

[领口与内衬 / Neck and lining](detail/body_inner.png) · [上衣 / Shirt](detail/body_shirt.png) · [腹部 / Abdomen](detail/body_torso.png) · [短裤 / Shorts](detail/body_shorts.png) · [中发 / Middle](../reference/side-xy.webp) · [后发 / Back](../reference/back-xy.webp)

图像补绘使用幻光原图与 RouteK Banana 3。遮挡处的肩、肘和衣物为推测。由本地构建器配准、去底、分层并生成绑定。  
RouteK Banana 3 supplied the repair art from Huanguang references. Occluded shoulders, elbows and cloth are inferred. The local builder registers the art, removes the matte, cuts the alpha masks and creates the rig.

## 原始画布与绑定部件对比 / Source canvases vs. rigged parts

四张 5440 × 3060 的透明原画共用同一原点。下表从底层到顶层排列。耳机图层保留，运行时关闭。  
The four 5440 × 3060 transparent source canvases share an origin. The list runs from back to front. The headset artwork remains available and is hidden at runtime.

1. [身体与颈部 / Body and neck](body_inner.png)
2. [头部与后发 / Head and back hair](face_base.png)
3. [刘海 / Bangs](hair_bangs.png)
4. [耳机 / Headphones](headphones.png)

眼睛、眉毛与嘴部的独立控制见 [绑定文件](../rig.json)。[三视图](../reference/huanguang-three-view.png) 用于后续绘制，侧面与背面为推测。  
For separate eyes, brows and mouth controls, see the [rig](../rig.json), [runtime textures](runtime/) and [detail layers](detail/). The [three-view sheet](../reference/huanguang-three-view.png) is a drawing aid with inferred side and back views.

## 原画与前发网格对比 / Source masks vs. front locks

[前发分层图 / Hair map](../reference/forelocks-xy.webp) · [站姿与关节 / Joint map](../reference/body-xy.webp) · [完整坐标 / Grid](../xy-grid.json)

`xy-grid.json` 中每个部件的 X 和 Y 数组为渲染器的静态网格线。取任意一列 X 与一行 Y 就可得到一个网格顶点。`pairs` 记录半间距和高度。  
For each part in `xy-grid.json`, combine each X column with every Y row to recover the renderer’s bind vertices. A `pairs` entry stores half the horizontal spacing and the shared height. Its coordinates are (500 − spacing, Y) and (500 + spacing, Y).
