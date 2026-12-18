# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

## 幻光 1.23 原始素材与补绘对比 / Huanguang 1.23 source and reconstruction

[原始对位图 / Aligned torso](detail/torso-bind.png) · [部件索引 / Torso map](../reference/torso-xy.webp) · [补绘图 / Repair atlas](../source/routek-panels-1.23.png) · [发型参考 / Hair atlas](../source/routek-1.23.jpg) · [虹膜参考 / Iris](../source/routek-iris-1.23.jpg)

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
