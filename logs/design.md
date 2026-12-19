# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

[返回主页 / Home](../README.md) · [版本索引 / Versions](versions.md)

## 前发设计与实际拆分对比 / Hair concept vs. rigged cuts

图示格式参考所提供的《桃祈 · 前发拆分图》。[RouteK 概念图](../characters/huanguang/reference/hair-study-routek.webp) 沿用了样例上的尺寸标注。下图为幻光实际分层，采用 640 × 600 像素的前发贴图，根点和轴心以模型画布坐标表示。  
The supplied *Taoqi · Front Hair Breakdown* informed the layout and numbering. The [RouteK study](../characters/huanguang/reference/hair-study-routek.webp) retained the example’s size label. The diagram below uses Huanguang’s actual 640 × 600 fringe textures. The pivot and root coordinates are in model space.

![前发拆分图 / Nine front hair layers](../characters/huanguang/reference/forelocks-xy.webp)

## 正面坐标与实际站姿对比 / Bind points vs. standing pose

![站姿与关节坐标 / Front pose with X–Y joints](../characters/huanguang/reference/body-xy.webp)

坐标原点在左上角，X 向右，Y 向下。图中按画面分左右，文件名按角色自身分左右。  
Coordinates start at the top left. X increases to the right and Y increases downwards. The diagrams use screen directions. Layer IDs use the character’s left and right.

## 三视图与运行素材对比 / Design sheet vs. runtime art

[三视图原图 / Full-size PNG](../characters/huanguang/reference/huanguang-three-view.png) · [运行绑定 / Rig](../characters/huanguang/rig.json) · [角色配置 / Pack](../characters/huanguang/pack.json)

![幻光正面、侧面、背面 / Huanguang front, profile and back](../characters/huanguang/reference/huanguang-three-view.png)

根据原始立绘与正视渲染图，通过图像生成 API 制作。侧面、背面及遮挡处细节为推测，供后续绘制核对。三视图不参与渲染。  
Generated through the image API from the supplied full-body art and the Front render. The profile, back and hidden details are inferred design references. The rig uses Huanguang’s Front artwork and its registered repair layers.

[更新与验证 / Changes and checks](README.md) · [源码与许可 / Source and license](../studio-patch/README.md) · [清单 / Manifest](../langcore.json)

<!-- Future personal changes must build on the supplied langcore-source_2.zip source and preserve every reference.  后续更新保留首行双语对比及来源链接，更新记录仅收录幻光自己的迭代。 Keep the bilingual comparison and both source links first. Release notes cover Huanguang changes only. -->
