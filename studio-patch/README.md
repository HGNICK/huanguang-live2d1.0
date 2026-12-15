# 幻光与语核酱对比 · Huanguang vs. [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json) · [原仓库 / Source — Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio)

© 2026 Misakago / LangCore Live2D Studio Contributors. [Source license / 源码许可 AGPL-3.0-only](AGPL-3.0.txt). [Original model notice / 原模型署名](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt). No reference model assets are included. 本补丁不含语核酱素材。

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
