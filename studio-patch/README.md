# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

© 2026 Misakago / LangCore Live2D Studio Contributors. [Source license / 源码许可 AGPL-3.0-only](AGPL-3.0.txt). [Original model notice / 原模型署名](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt). No reference model assets are included. 本补丁不含语核酱素材。

## 1.8 与 1.7 对比 / Comparing 1.8 and 1.7

2026-12-15 · [幻光 1.8 完整补丁 / Huanguang 1.8 full patch](huanguang-1.8.patch) · [AGPL-3.0-only](AGPL-3.0.txt)

在未修改的 langcore-source_2.zip 源码上应用 1.8 补丁。请勿叠加 1.7 补丁。新增左右手臂独立的两级延迟，调整肩部、袖口与衣摆联动。  
Apply 1.8 to a fresh copy of the supplied Studio source. Use only one patch version. This revision adds two stages of follow-through per arm and couples shoulder lift, cuffs and jacket hems.

```sh
git apply --check /path/to/huanguang-1.8.patch
git apply /path/to/huanguang-1.8.patch
```

重新构建并载入幻光 1.8.0。线上仅导入角色包时仍使用标准物理。延迟数据仅在本地物理引擎和渲染器间共享，不通过 OBS 参数流传送。  
Rebuild Studio and load Huanguang 1.8.0. The hosted character import alone uses standard physics. Follow-through state is local to the physics engine and renderer and is excluded from the OBS parameter stream.

在 30、60 和 120 Hz 的单臂阶跃测试中，腕部延迟信号在 0.60–0.61 秒内降至 0.01 以下。重置或关闭物理会清除延迟。  
At 30, 60 and 120 Hz, the wrist offset signal fell below 0.01 within 0.60–0.61 s after a unit arm step. Resetting or disabling physics clears the offsets.

原始文件 / Original source SHA-256
- `src/engine/physics.ts` — `f3c6c419e13dcd11f8629996850d8d34a2c7f9b170b216fd0e56dcfe8ec7201c`
- `src/engine/webglRenderer.ts` — `ac618394e3303a9ffdaa31baa54dda74468531191e615a83ac634319f3b73c04`

## 标准版与补丁版 / Standard vs. patched

2026-12-15 · Huanguang 1.7.0 · [完整修改源码差异 / Full source diff](huanguang.patch)

标准版使用原生肩轴和衣摆物理。幻光补丁增加肘部渐进弯曲、手腕跟随和抬臂时的衣摆牵引。动作由现有参数驱动，未增加独立肘部滑杆。  
The standard renderer uses its existing shoulder rotation and cloth response. The Huanguang patch adds gradual elbow flex, wrist follow-through and hem lift driven by the existing controls. There is no independent elbow slider.

补丁基于用户提供的 langcore-source_2.zip 内的 Studio 1.0.0。先在解压的 langcore-live2d-studio 根目录检查，再应用。将路径改为本地补丁位置。保留上游署名与许可。  
Based on the supplied Studio 1.0.0 source archive. Run these commands from the extracted Studio root, substituting the local patch path. Retain upstream notices and licenses.

```sh
git apply --check /path/to/huanguang.patch
git apply /path/to/huanguang.patch
```

Original file / 原文件 `src/engine/webglRenderer.ts` SHA-256  
`ac618394e3303a9ffdaa31baa54dda74468531191e615a83ac634319f3b73c04`

使用原项目的构建流程，加载本仓库的幻光 1.7.0。仅导入角色包不会更改线上渲染器。  
Rebuild Studio using its existing build process and load Huanguang 1.7.0. Importing the character package alone cannot modify the hosted renderer.

If hosting a modified Studio, keep its source download available with the modified files and build instructions. 如部署修改版，请保留源码下载入口并提供对应修改及构建说明。
