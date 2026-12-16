# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

## 原始画布与绑定部件对比 / Source canvases vs. rigged parts

四张 5440 × 3060 的透明原画共用同一原点。下表从底层到顶层排列。耳机图层保留，运行时关闭。  
The four 5440 × 3060 transparent source canvases share an origin. The list runs from back to front. The headset artwork remains available and is hidden at runtime.

1. [身体与颈部 / Body and neck](body_inner.png)
2. [头部与后发 / Head and back hair](face_base.png)
3. [刘海 / Bangs](hair_bangs.png)
4. [耳机 / Headphones](headphones.png)

眼睛、眉毛与嘴部的独立控制见 [绑定文件](../rig.json)。[三视图](../reference/huanguang-three-view.png) 用于后续绘制，侧面与背面为推测。  
For separate eyes, brows and mouth controls, see the [rig](../rig.json), [runtime textures](runtime/) and [detail layers](detail/). The [three-view sheet](../reference/huanguang-three-view.png) is a drawing aid with inferred side and back views.
