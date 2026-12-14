# Huanguang · 幻光

[Open Huanguang in LangCore Studio](https://live2d.misakamikoto.tech/?pkg=HGNICK/huanguang-live2d1.0) · [Original PNGs](characters/huanguang/parts/) · [Runtime textures](characters/huanguang/parts/runtime/)

![Huanguang in neutral, wink, starry-eye and tilted closed-eye poses](poses.jpg)

## Try the character

Choose **Manual** to try head yaw, pitch and roll or move each arm independently. Use **Wink** and **Starry** to check the eye overlays. Compare **A** and **O** for the mouth shapes. If the stage cannot start WebGL 2, check hardware acceleration in your browser.

To import from GitHub, use `HGNICK/huanguang-live2d1.0`. The [package manifest](langcore.json) points to the [character pack](characters/huanguang/pack.json) and [rig](characters/huanguang/rig.json).

## Artwork and rig

The 23 runtime parts use a 1000 × 1530 canvas. They include the torso and legs, two arms, the head, bangs, headphones, seven parts per eye including the brow, and three mouth shapes. The renderer positions cropped textures using the bounds in the rig. The eyes, eyebrows and mouth include newly drawn details. The arms move from shoulder pivots. Fingers, legs and individual strands of back hair are not independently articulated.

The four original 5440 × 3060 source PNGs remain at their original paths. Use those for editing at full resolution. The runtime textures are smaller to fit the remote loader and reduce transfer and GPU memory use.

## Head alignment · 1.1.2

The head assembly rotates 7° clockwise relative to the original artwork. The updated neck extends behind the jaw to maintain coverage during turns and tilt. The four source images are unchanged.

## Blink refinement · 1.1.1

The upper lashes follow the eyelid throughout a blink. Separate lower lashes track the lower edge. The upper and closed lash shapes were adapted from a text-only generation using RouteK Nano Banana 3.

![Nine steps from closed to open](blink.jpg)

## Checks

The preview shows real WebGL 2 renders using LangCore Studio at [6d8543a](https://github.com/Misakago/langcore-live2d-studio/commit/6d8543a). The local test used the GitHub package loader with local asset responses, then rendered neutral, wink, starry eyes, rounded mouth, gaze, head tilt and both arm extremes. Camera and microphone tracking require separate device testing.

This repository contains a LangCore character package. It does not include a Cubism model or SDK.
