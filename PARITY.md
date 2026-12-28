# ColorBlindness parity

- **Upstream:** `https://github.com/cech12/ColorBlindness`, commit `2bc87558d1b1e8af5425a5dd974617a10d5526bb`
- **Target:** Minecraft `26.4.1`, Marrow SDK `^0.3.19`
- **Mod id and namespace:** `colorblindness`, as upstream.

## Features

| Upstream | Here |
|---|---|
| Eight neutral effects with their colors, no effect on the body | Same, `defs.blood` |
| Effect icons and English names | Same files |
| Each effect filters the screen with its matrix | Same matrices, `hooks.blood` `matrix` |
| Order and rules when several are active | Same, `combined` |
| Filters the finished frame: hand, HUD and menus too | Same (`Gpu.post_pass_final`). A mod that a server sent filters the world only |
| No options, no potions, no items | Same |

## Better than the original

| What | Proof |
|---|---|
| One pass for any set of effects | `EffectRendererHelper.java` `renderColorBlindnessEffect` processes one post chain per effect, each chain with two passes. Test: "four effects are drawn with one pass that equals four passes" |
| No allocation to work out the picture | `getActiveShaders` makes a new `ArrayList` every frame. Test: "working out the matrix allocates nothing" |
