# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

[打开幻光 / Open Huanguang](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0) · [10 秒预览 / 10-second preview](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/locks.mp4) · [绑定 / Rig](characters/huanguang/rig.json)

![幻光转头测试 / Huanguang head turns](locks.jpg)

## 模型结构对比 / Rig comparison

| 项目 / Feature | 语核酱 / LangCore NB3 v3 | 幻光 / Huanguang 1.6.0 |
| --- | --- | --- |
| 画布 / Canvas | 864 × 1152 | 1000 × 1530 |
| 总部件 / Parts | 47 | 47 |
| 头发 / Hair sections | 5 | 12 |
| 后发 / Back hair | 单片变形 / One warped mesh | 内外四束 / Four inner and outer locks |
| 前发与侧发 / Front and sides | 刘海、两侧发与呆毛 / Fringe, two side locks and crown tuft | 两片刘海、六片侧发 / Two fringe sections and six side locks |
| 显式绑定 / Explicit grip bindings | 0 | 24 |
| 九轴网格 / Nine-axis grids | 未单独配置 / No explicit grids | 分组与逐束调整 / Group and per-lock adjustments |

对比基于提供的源码包 `langcore-source_2.zip`，内含 Studio 1.0.0 和模型 `3.0.0-commercial-nb3-full`。语核酱的呆毛有单独的弹簧。幻光的发束共用前、侧、后三组弹簧，同组发束的摆幅可以不同。  
The supplied archive contains Studio 1.0.0 and model `3.0.0-commercial-nb3-full`. LangCore has a dedicated crown-tuft spring. Huanguang uses shared front, side and rear spring channels with different motion scales per lock.

## 幻光版本对比 / Huanguang version comparison

### 1.6.0 · 发束运动 / Hair motion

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

### 预览与验证 / Preview and checks

在 Studio 中导入 `HGNICK/huanguang-live2d1.0`，开启物理与九轴头部运动。预览暂时隐藏耳机，便于观察鬓发。默认模型佩戴耳机。手臂仍以肩部为轴，没有独立肘关节。  
Import `HGNICK/huanguang-live2d1.0` with physics and nine-axis head motion enabled. The preview hides the headset to show the temple locks. The model wears it by default. Arm motion still uses shoulder pivots without independent elbows.

本地使用所提供的源码渲染 200 帧脚本动作，包括转向、反向和停顿。此仓库为角色包，不含 Cubism 模型或 SDK。  
The supplied Studio source rendered 200 scripted frames locally, including turns, reversals and a pause. This character package contains no Cubism model or SDK.

[原画 / Artwork](characters/huanguang/parts/) · [运行时贴图 / Textures](characters/huanguang/parts/runtime/) · [清单 / Manifest](langcore.json) · [角色配置 / Pack](characters/huanguang/pack.json)

<!-- 后续更新保留首行双语对比及来源链接，更新记录仅收录幻光自己的迭代。 Keep the bilingual comparison and both source links first. Release notes cover Huanguang changes only. -->
