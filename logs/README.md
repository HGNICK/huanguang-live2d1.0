# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

**来源与署名 / Source and credit**  
参考模型语核酱由 Misakago 创作。幻光使用自己的原画与绑定数据，仓库不包含语核酱的模型素材。  
Misakago created the reference character. Huanguang uses its own artwork and rig. The reference model assets are excluded from this package.

[语核酱素材声明 / Reference asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) · © 2026 Misakago / LangCore Live2D Studio Contributors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

## 幻光 1.22 与 1.21 对比 / Huanguang 1.22 vs. 1.21

2026-12-17 · [正面角色 / Front](../README.md) · [前发拆分 / Hair map](../characters/huanguang/reference/forelocks-xy.webp) · [站姿坐标 / Stance](../characters/huanguang/reference/body-xy.webp) · [完整网格 / Grid](../characters/huanguang/xy-grid.json) · [补丁 / Patch](../studio-patch/huanguang-1.22.patch)

- 从幻光已有原画拆出顶发和八束前发。05 保留独立原画，交界处在不透明层下补足 8 个原图像素。补丁增加各束的跟随延迟。  
  Split the existing art into one fixed crown and eight independently weighted locks. Lock 05 retains its own texture. The opaque seams allow eight source texels of overlap. The patch adds separate response times to a shared spring.
- 校正躯干、腰线、上臂和鞋底，去掉旧补丁重复施加的腰部倾斜补偿。耳机挂到头部，默认关闭。  
  Aligned the torso, belt, upper arms and soles. Removed a second waist correction from the previous patch. Headphones now use the head accessory slot and stay off.
- 保留原始参考资料和个人迭代记录。[1.21 说明 / Previous overview](https://github.com/HGNICK/huanguang-live2d1.0/blob/b949cd44fc7d78efa5dd33e22536b78331328840/README.md) · [1.21 模拟 / Earlier simulation](camera-1.21.mp4)

### 原版与补丁版检查对比 / Stock and patched renderer checks

| 检查 / Test | 原版 / Stock | 补丁 / Patched |
| --- | --- | --- |
| 九轴与回中 / Nine poses and return | [颈轴与双眼 / Coordinates](camera-1.22.csv) | [颈轴与双眼 / Coordinates](camera-1.22-patched.csv) |
| 发根与发梢 / Root and tip travel | [双向测试 / Sway](locks-1.22.csv) | [双向测试 / Sway](locks-1.22-patched.csv) |
| 图层 / Layers | [122 层可见 / 122 visible](layers-1.22-front.csv) | [108 层变形，14 层鞋部固定 / 108 deformed, 14 planted](layers-1.22-front-patched.csv) |

用提供的 Studio 源码在本地 WebGL 2 渲染。正视跟随开启时，九组输入中的颈部 X 均为 500，眼高差为 0。两端输入下八束发根的偏移为 0。源码测试 468 项通过，3 项跳过，0 项失败。  
The supplied Studio source ran locally with WebGL 2. With Front camera follow active, all nine head inputs kept the neck at X = 500 and both eyes level. All eight locks stayed attached at both sway extremes. The source suite passed 468 tests with three skips and zero failures.

下方记录只描述各自版本。 / Earlier sections document the controls and results for those releases.

## 幻光 1.21 与 1.20 对比 / Huanguang 1.21 vs. 1.20

2026-12-16 · [在线查看 / Open Studio](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0) · [使用说明 / Setup](../README.md) · [源码补丁 / Patch](../studio-patch/huanguang-1.21.patch)

| 范围 / Scope | 幻光更新 / Huanguang changes |
| --- | --- |
| 角色入口 / Selection | 仅保留原有正视角色，构建器只输出一套绑定。 / The original front character is the only entry and build target. |
| 网页 / Hosted Studio | 正视跟随抑制头部侧倾、躯干偏移和双眼差动，保留俯仰、左右跟随、同步视线、真人眨眼和口型。 / Front camera follow removes roll, torso drift and differential gaze while keeping nods, small turns, shared gaze, live blinks and speech. |
| 源码 / Patched Studio | 初始稳定 0.45 秒取中位姿势。连续移动达 1.2 秒后沿用 Studio 的校准零点。保留手动校准，限制反向速度，追踪丢失后平缓回正。 / Average 0.45 s of stable input. Fall back to Studio’s origin after 1.2 s of continuous motion. Respect manual calibration, limit reversal speed and ease to center on signal loss. |
| 素材 / Design | [正侧背参考图 / Front, side and rear reference](../characters/huanguang/reference/huanguang-three-view.png) 仅供绘制，侧面和背面是推测。 / Profile and rear details are inferred for artwork review only. |

### 网格与动态验证对比 / Pose and motion checks

| 检查 / Check | 结果 / Result |
| --- | --- |
| [九轴与回中 / Nine poses and reset](camera-1.21.csv) | 原版渲染器，正视跟随开启。九点左右眼高差均为 0，颈轴 x = 504。 / With the preset in the stock renderer, both eyes stayed level at all nine points. Neck x stayed at 504. |
| [图层 / Layers](layers-1.21-front.csv) | 118 个部件，117 个启用。逐层隐藏均能测到画面变化，耳机关闭。 / Each of the 117 enabled meshes out of 118 changed the image when hidden. The headset is off. |
| [模拟动作 / Simulated tracking](camera-1.21.mp4) | 补丁渲染器，6 秒、30 fps。合成输入包含转向、点头、眨眼、口型和信号丢失。 / The patched renderer runs six seconds of synthetic turns, nods, blinks, speech and tracking loss at 30 fps. |
| [补丁测试 / Patch tests](../studio-patch/README.md) | 24、30、60、120 Hz 模拟追踪。464 项通过，3 项跳过，0 项失败，构建成功。 / Simulated tracking at 24, 30, 60 and 120 Hz. 464 tests passed, 3 skipped, 0 failed. Production build passed. |

在本地使用提供的源码测试。九轴输入为 −30、0、+30 的组合，眼中心最大横移约 3.43，纵移约 3.16 个模型单位。此处数值不含额外视线偏移。实际摄像头与本地 VTS 仍需实测。  
Local tests used the supplied source. At all combinations of −30, 0 and +30, the midpoint of the eyes moved at most 3.43 model units horizontally and 3.16 vertically with gaze centered. Live camera and local VTS playback remain unverified.

**云端导入 / Hosted import** · [1.21 测试链接 / Pinned 1.21 preview](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0@5e26152c6e078f373e64656eb9c77178aa86b659&char=huanguang&mode=manual&zoom=1.85&panY=-0.85)

网页识别到一个幻光角色，并已验证「正视跟随」可开启。测试用云浏览器无法启动 WebGL 2，界面显示三轴回退，无法验证在线画面与实机面捕。上方九轴数据和演示均来自本地渲染。  
The hosted package showed one Huanguang character and accepted the Front camera follow toggle. The test browser could not start WebGL 2 and showed the three-axis fallback. The nine-pose measurements and preview above came from local rendering. Live hosted tracking remains unverified.

## 当前版本与历史记录 / Current and archived versions

- [1.6–1.20 及早期记录 / Character changes and earlier notes](history-through-1.20.md)
- [1.7–1.20 源码补丁说明 / Source patch history](studio-through-1.20.md)
- [1.20 颈部对比 / Neck alignment](neck-1.20.jpg) · [1.19 口型 / Mouth](mouth-1.19.jpg) · [1.17 面部 / Face](face-1.17.jpg)

<!-- Future personal changes must build on the supplied langcore-source_2.zip source and preserve every reference.  后续更新保留首行双语对比及来源链接，更新记录仅收录幻光自己的迭代。 Keep the bilingual comparison and both source links first. Release notes cover Huanguang changes only. -->
