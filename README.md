# Source · [Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio) · [语核酱 LangCore · NB3 Live2D v3](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/rig.json)

Original Studio and reference character by [Misakago](https://github.com/Misakago). The uploaded Studio source identifies the bundled model as `langcore`. Its [character asset notice](https://github.com/Misakago/langcore-live2d-studio/blob/main/public/model/NOTICE.txt) credits Misakago and LangCore Live2D Studio Contributors © 2026 and specifies [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Huanguang uses its own artwork and rig. The reference model is used for comparison only.

## Huanguang · 幻光

[Open Huanguang in LangCore Studio](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0) · [Original PNGs](characters/huanguang/parts/) · [Runtime textures](characters/huanguang/parts/runtime/)

## Hair and ear coverage · 1.5.0

![Hair alone, headset and two turns](hair.jpg)

[Watch the four-second hair motion test](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/hair.mp4)

The 47-part rig uses 45 textures. Two temple meshes reuse the side hair textures to cover the ears beneath the earcups. Ten moving sections share the front, side and rear spring channels with different response scales. The headset follows the head directly. The nine-axis grids correct the remaining three-degree tilt and the fringe casts a lighter shadow.

The preview uses scripted turns in the local LangCore renderer. The following sections describe older revisions.

## Hair, headset and sleeves · 1.4.0

The fringe and two cheek locks use separate meshes. Both locks use the side hair springs with slightly different motion scales. The back hair remains attached to the head. The raised band clears the crown while the earcups stay beside the ears. Upper torso spring strength is reduced from 0.24 to 0.17.

Both arms use the right sleeve and glove design, mirrored on the left. Shoulder seams follow the torso. Hands and arm warmers pass in front of the jacket. Both arm warmer junctions stayed within 0.002 model pixels in 40 scripted samples. Arms still rotate from the shoulder without independent elbow controls.

The following previews show earlier revisions.

## Head and upper body · 1.3.0

![Headset fit during turns](fit.jpg)

[Watch the close-up motion test](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/fit.mp4)

The head, face and hair share nine-direction pose controls. The bangs retain softer follow-through. The headset follows a crown anchor, and the shirt moves with breathing and changes in torso direction. Enable physics and nine-axis head motion in Studio for this setup.

In 40 local renderer samples with scripted turns up to 22 degrees, the crown anchor stayed fixed relative to the head. Relative displacement at the two earcup sample points stayed below 1.63 model pixels.

## Mesh attachments · 1.2.1

Eleven mesh bindings keep the arms and hands connected to their sleeves, the jacket panels attached to the torso and the legs anchored to the shorts. The bow and both cords share one waistband anchor so the ends can swing freely. Shoes follow the legs. Elbows, knees and ankles have no independent controls.

Across 40 sampled frames in the local LangCore renderer, the separation at each of the 11 bound points stayed below 0.001 model pixels. This measures the anchors only.

## Clothing and arm motion · 1.2.0

[Watch the four-second physics test](https://raw.githubusercontent.com/HGNICK/huanguang-live2d1.0/main/sway.mp4) · [Browse all 45 textures](characters/huanguang/parts/runtime/)

![Arm movement and fabric sway at three points during the test](sway.jpg)

| Parts | Motion |
| --- | --- |
| Upper arms, arm warmers and gloved hands | Each side uses a shared shoulder pivot. The sleeves extend behind the jacket. Hand and wrist movement follows the arm. |
| Left and right jacket panels | Breathing, body rotation and cloth sway move the open hems. |
| Waist bow and two drawstrings | The knot stays near the waistband while the cords respond at different strengths to ribbon and fabric motion. |
| Legs and shoes | Each leg and shoe has a separate texture. All four follow the lower body together. |

The test uses the LangCore WebGL renderer and default physics settings with scripted arm, head and torso motion. It covers 80 frames at 20 fps. No camera input is used. This rig does not have independent elbow, finger, knee or ankle controls.

## Try the character

Choose **Manual** to try head yaw, pitch and roll or move each arm independently. Use **Wink** and **Starry** to check the eye overlays. Compare **A** and **O** for the mouth shapes. If the stage cannot start WebGL 2, check hardware acceleration in your browser.

To import from GitHub, use `HGNICK/huanguang-live2d1.0`. The [package manifest](langcore.json) points to the [character pack](characters/huanguang/pack.json) and [rig](characters/huanguang/rig.json).

## Artwork and rig

The 45 runtime textures share a 1000 × 1530 canvas. Each part has its own bounds and pivot in the rig. The eyes, eyebrows and mouth include drawn details. Back hair remains attached to the head.

The four original 5440 × 3060 source PNGs remain at their original paths. Use those for editing at full resolution. The runtime textures are smaller to fit the remote loader and reduce transfer and GPU memory use.

## Head alignment · 1.1.2

The head assembly rotates 7° clockwise relative to the original artwork. The updated neck extends behind the jaw to maintain coverage during turns and tilt. The four source images are unchanged.

## Blink refinement · 1.1.1

The upper lashes follow the eyelid throughout a blink. Separate lower lashes track the lower edge. The upper and closed lash shapes were adapted from a text-only generation using RouteK Nano Banana 3.

![Nine steps from closed to open](blink.jpg)

## Checks

The preview shows real WebGL 2 renders using LangCore Studio at [6d8543a](https://github.com/Misakago/langcore-live2d-studio/commit/6d8543a). The local test used the GitHub package loader with local asset responses, then rendered neutral, wink, starry eyes, rounded mouth, gaze, head tilt and both arm extremes. Camera and microphone tracking require separate device testing.

This repository contains a LangCore character package. It does not include a Cubism model or SDK.
