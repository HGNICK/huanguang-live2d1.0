# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

## 幻光历次更新对比 / Huanguang release history

[主页 / Home](../README.md) · [验证日志 / Render checks](README.md) · [历史补丁 / Patch history](studio-through-1.20.md) · [当前补丁 / Studio patch](../studio-patch/README.md)

点版本号查看详细记录，点提交编号查看对应文件。每个版本只列幻光自己的改动。  
Select a version for its notes or a commit for its files. The table covers Huanguang changes only.

## 正视角色与分层 / Front rig and layers

| 详情 / Details | 幻光更新 | Huanguang changes | 快照 / Snapshot |
| --- | --- | --- | --- |
| [1.27 发束透视 / Fringe](README.md#ribbons-1-27) | 更新细束遮罩，调整斜向眼线和下巴透视。 | Rebind fine strands and refine the eye line and chin in diagonal turns. | [转向对比 / Comparison](ribbons-1.27.webp) |
| [1.27 柔影 / Shading](README.md#detail-1-27) | 恢复刘海和眼周柔影，优化发丝、高光与眨眼。 | Restore fringe and eyelid shading, refine hair and stabilize blinks. | [柔影对比 / Comparison](shading-1.27.webp) |
| [1.27 头部 / Head](README.md#head-1-27) | 五层校准，耳机仅存档。 | Five-layer alignment and depth cues in head turns. Headphones archived. | [转向对比 / Turns](head-1.27.webp) |
| [1.27.0](README.md#v1-27-0) | API 分层后逐组生成后发、侧发与刘海。 | API separation followed by rear, temple and fringe generation. | [发束对比 / Comparison](hair-1.27.webp) |
| [1.26.0](README.md#v1-26-0) | 十七片素体、细发束、五官与九轴。 | Mannequin, filament motion, face and nine poses. | [59089cb](https://github.com/HGNICK/huanguang-live2d1.0/tree/59089cb1a16ec5962463db4487dc0fe783fe087e) |
| [1.25.0](README.md#v1-25-0) | 统一发顶，收拢翘发，让短袖盖住翻领。 | One crown, tapered hair strands and sleeves that overlap the lapels. | [ce482cd](https://github.com/HGNICK/huanguang-live2d1.0/tree/ce482cde20c7ec314c7f140c54c9e56c1318d232) |
| [1.24.0](README.md#v1-24-0) | 修正俯仰与转头透视，重画眼睑，躯干拆为八片。 | Foreshortened the far eye, refined the jaw and eyelids, and split the torso into eight meshes. | [9acf1d3](https://github.com/HGNICK/huanguang-live2d1.0/tree/9acf1d3ec547022bd6a9ececb5409b4ca1bfd48e) |
| [1.23.0](README.md#v1-23-0) | 前、中、后发各九片，分离躯干、衣物和遮罩。 | Split the bob into three rows of nine meshes and separated torso, clothing and eye masks. | [4f8250b](https://github.com/HGNICK/huanguang-live2d1.0/tree/4f8250baea7e2cfaa1a3e679d0683d1c39fd5faf) |
| [1.22.0](README.md#v1-22-0) | 用坐标网格校正站姿，拆出八束刘海，耳机改为头部配件。 | Aligned joints on the X–Y grid, rigged eight fringe locks and mounted the headset as an accessory. | [57d7c3b](https://github.com/HGNICK/huanguang-live2d1.0/tree/57d7c3bbfc250e2209e144926bc15e1dc897f70f) |
| [1.21.0](README.md#v1-21-0) | 只保留正视角色，增加正视跟随与失去追踪后的回中。 | Kept one Front rig, added a forward-facing camera preset and eased tracking recovery in the patch. | [b949cd4](https://github.com/HGNICK/huanguang-live2d1.0/tree/b949cd44fc7d78efa5dd33e22536b78331328840) |

## 面捕与表情 / Tracking and expressions

| 详情 / Details | 幻光更新 | Huanguang changes | 快照 / Snapshot |
| --- | --- | --- | --- |
| [1.20.0](history-through-1.20.md#v1-20-0) | 对齐颈部、五官与肩口，统一九轴开关前后的正视效果。 | Leveled the face with nine-axis motion on or off and aligned the collar and sleeve tops. | [f4b6833](https://github.com/HGNICK/huanguang-live2d1.0/tree/f4b683385ebd6b8cab0a866c7e6499147bf9d147) |
| [1.19.0](history-through-1.20.md#v1-19-0) | 重做口型，为 118 个部件增加逐层渲染测试。 | Rebuilt the mouth and added per-layer rendering checks for the 118-part rig. | [4f49ab4](https://github.com/HGNICK/huanguang-live2d1.0/tree/4f49ab45b7ec6552d040cd8c6cfa068e0d15e555) |
| [1.18.0](history-through-1.20.md#v1-18-0) | 固定正面五官中线，减少面捕时的视线偏移。 | Centered the facial landmarks and reduced gaze drift during tracking. | [4c51813](https://github.com/HGNICK/huanguang-live2d1.0/tree/4c5181372c832b8193bd3c3902827099458b711b) |
| [1.17.0](history-through-1.20.md#v1-17-0) | 调整发顶与眼睑，淡化腮红，增加同步眨眼。 | Aligned the crown and lids, softened the blush and added a paired blink preset. | [af58cbc](https://github.com/HGNICK/huanguang-live2d1.0/tree/af58cbc558725ded1d069501c4d2e28828ebd652) |
| [1.16.0](history-through-1.20.md#v1-16-0) | 放大双眼，平衡腮红，暂时隐藏耳机。 | Enlarged the eyes, balanced the cheeks and disabled the headset. | [52d20ab](https://github.com/HGNICK/huanguang-live2d1.0/tree/52d20ab1477b332396c3228a9e569e84638fd094) |
| [1.15.0](history-through-1.20.md#v1-15-0) | 稳定面捕和眼睑，加入网页姿态控制。 | Stabilized tracking, aligned the lids and added hosted pose controls. | [8142a48](https://github.com/HGNICK/huanguang-live2d1.0/tree/8142a48643499e253315cc9b95b0cd3968c8ea3b) |
| [1.14.0](history-through-1.20.md#v1-14-0) | 校正五官与九轴网格，减小回弹。 | Aligned facial features, adjusted the head grids and reduced spring overshoot. | [d149602](https://github.com/HGNICK/huanguang-live2d1.0/tree/d149602a1fccbe36eaf3a3be274b26a67c8dd288) |

## 姿态与物理 / Pose and physics

| 详情 / Details | 幻光更新 | Huanguang changes | 快照 / Snapshot |
| --- | --- | --- | --- |
| [1.13.0](history-through-1.20.md#v1-13-0) | 根据双手间距限制前臂内收。 | Used hand clearance to guide inward forearm movement. | [c184f99](https://github.com/HGNICK/huanguang-live2d1.0/tree/c184f99947fb7609701a01d7d4db3aa27cadae8a) |
| [1.12.0](history-through-1.20.md#v1-12-0) | 缓和肩膀急停、反向与手臂内收。 | Smoothed shoulder stops, reversals and inward reach. | [a4a9f65](https://github.com/HGNICK/huanguang-live2d1.0/tree/a4a9f65f143807f53ca5a20af95aeadd5d37845a) |
| [1.11.0](history-through-1.20.md#v1-11-0) | 调整头梁弧度、呼吸与发束回弹。 | Refitted the headset arch and smoothed breathing and hair response. | [126f244](https://github.com/HGNICK/huanguang-live2d1.0/tree/126f2446671f557bfa448629f06f4a15b0ad1b3a) |
| [1.10.0](history-through-1.20.md#v1-10-0) | 对齐髋、膝与双脚，稳定正面站姿。 | Aligned hips, knees and feet to hold an upright stance. | [f858e27](https://github.com/HGNICK/huanguang-live2d1.0/tree/f858e277cfbe2c353d23ba806899038f40f70462) |
| [1.9.0](history-through-1.20.md#v1-9-0) | 加入独立肘腕控制与统一发束控制。 | Added independent elbow and wrist controls and shared hair motion. | [78db951](https://github.com/HGNICK/huanguang-live2d1.0/tree/78db951d5059189193dbbdf6463bc31079413c90) |
| [1.8.0](history-through-1.20.md#v1-8-0) | 让肩膀、袖口与衣摆依次跟随。 | Adjusted how cuffs and hems follow shoulder movement. | [a06bae3](https://github.com/HGNICK/huanguang-live2d1.0/tree/a06bae3190c6c1f3ae4d71484f7681cf54b40969) |
| [1.7.0](history-through-1.20.md#v1-7-0) | 加入可选源码补丁，联动手臂与衣袖。 | Added an optional Studio patch for arm and sleeve motion. | [3fe0405](https://github.com/HGNICK/huanguang-live2d1.0/tree/3fe0405c6a4fd872f0ce3ff731d99822a41d8db5) |
| [1.6.0](history-through-1.20.md#v1-6-0) | 鬓角加入物理，按发束分配网格。 | Enabled temple motion and varied mesh density by lock. | [d5cafef](https://github.com/HGNICK/huanguang-live2d1.0/tree/d5cafef2974c9362622d4ca3f894049aee44d460) |

## 早期角色包 / Early character packages

| 详情 / Details | 幻光更新 | Huanguang changes | 快照 / Snapshot |
| --- | --- | --- | --- |
| [1.5.0](history-through-1.20.md#v1-5-0) | 拆分后发，遮住双耳并校正发型倾角。 | Segmented the back hair, covered the ears and leveled the cut. | [9921a85](https://github.com/HGNICK/huanguang-live2d1.0/tree/9921a854967d69daaa351b3387b7a592384e1487) |
| [1.4.0](history-through-1.20.md#v1-4-0) | 拆分刘海与侧发，统一袖套与肩部连接。 | Separated fringe and cheek locks and matched the two shoulder joins. | [a549b75](https://github.com/HGNICK/huanguang-live2d1.0/tree/a549b75089cde059b15892e0fa1a7e6cf66b9588) |
| [1.3.0](history-through-1.20.md#v1-3-0) | 联动头部九轴、耳机和上衣呼吸。 | Linked head turns, the headset anchor and shirt motion. | [417501f](https://github.com/HGNICK/huanguang-live2d1.0/tree/417501f227b396f73f639a6c0def197fe93d33ac) |
| [1.2.1](history-through-1.20.md#v1-2-1) | 为衣袖、腰部与髋部等增加 11 个绑定点。 | Added 11 mesh bindings for sleeves, waist, hips and other joins. | [b125d1d](https://github.com/HGNICK/huanguang-live2d1.0/tree/b125d1d84c9e994a813a4c67b8e320dc3b09696d) |
| [1.2.0](history-through-1.20.md#v1-2-0) | 分离四肢、外套与抽绳。 | Separated limbs, jacket panels and drawstrings. | [1e41ba9](https://github.com/HGNICK/huanguang-live2d1.0/tree/1e41ba9ee9da572ebb47bc6a97e019a7327b5d22) |
| [1.1.2](history-through-1.20.md#v1-1-2) | 将头部顺时针校正 7°，补全下颌后的颈部。 | Rotated the head 7° clockwise and extended the neck behind the jaw. | [ea51d4e](https://github.com/HGNICK/huanguang-live2d1.0/tree/ea51d4e5cd620eec1f49d741108c7c712902ff86) |
| [1.1.1](history-through-1.20.md#v1-1-1) | 让上下睫毛沿眼睑遮罩开合。 | Matched the upper and lower lashes to the blink masks. | [33ec9aa](https://github.com/HGNICK/huanguang-live2d1.0/tree/33ec9aa52188d383b0c7efc248eb68a80b54b029) |
| [1.1.0](history-through-1.20.md#v1-1-0) | 建立网页加载用的 21 片运行模型。 | Fitted 21 runtime parts to the remote loader’s canvas limit. | [049f436](https://github.com/HGNICK/huanguang-live2d1.0/tree/049f43614e1542314ca37a963ebc2e2f8373b7fb) |
| [1.0.0](history-through-1.20.md#v1-0-0) | 建立角色包，保存四张原始图层。 | Created the character package and stored the four original layers. | [0103079](https://github.com/HGNICK/huanguang-live2d1.0/tree/0103079f5e312455755d32fa2841c280a05bd490) |

<!-- Future personal changes must build on the supplied langcore-source_2.zip source and preserve every reference.  后续更新保留首行双语对比及来源链接，更新记录仅收录幻光自己的迭代。 Keep the bilingual comparison and both source links first. Release notes cover Huanguang changes only. -->
