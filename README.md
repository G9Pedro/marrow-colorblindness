# ColorBlindness (Unofficial Marrow Port)

<!-- pictures -->
<img src="./docs/logo.svg" width="96" align="right" alt="">

![ColorBlindness in the game](./docs/cover.webp)

![before](./docs/before.webp)
<!-- /pictures -->

Eight color blindness effects. While you have one, the whole screen is drawn in changed colors: world,
hand, HUD and menus. The mod is meant for packs, commands and other mods. For vanilla Minecraft `26.4.1`, written in Blood for
[Marrow](https://marrowmc.com).

> **Unofficial port:** an independent Marrow port of
> [cech12/ColorBlindness](https://github.com/cech12/ColorBlindness) (commit
> `2bc87558d1b1e8af5425a5dd974617a10d5526bb`, MIT). It is not made by, endorsed by, or affiliated
> with the upstream author or Mojang Studios. The Blood code was written new after the behaviour of
> the upstream mod.

## Use

```
/effect give @s colorblindness:deuteranopia 60
```

| Effect | Meaning |
|---|---|
| `achromatomaly` | Color weakness |
| `achromatopsia` | Color blindness |
| `deuteranomaly` | Green weakness |
| `deuteranopia` | Green blindness |
| `protanomaly` | Red weakness |
| `protanopia` | Red blindness |
| `tritanomaly` | Blue weakness |
| `tritanopia` | Blue blindness |

Several effects add up. Blindness wins over weakness of the same color, and achromatopsia replaces
all others. The mod is needed on the server and on every client. It has no options. If a server sent
you the mod, only the world is filtered, as Marrow does not let such a mod draw over menus.

## Better than the original

- One screen pass for any mix of effects. The original draws up to four, each with a second pass to
  copy the result back.
- No memory is allocated to decide what to draw. The original makes a new list every frame, also
  without any effect.

[`PARITY.md`](./PARITY.md) has the full comparison.

## Install

In the Marrow launcher, or `marrow add colorblindness`.

## Status

Its in-game test, [`tests/e2e/colorblindness.json`](./tests/e2e/colorblindness.json), passes in the real Minecraft 26.4.1.

Tested with `marrow test`, `marrow check --strict-wiring`, `marrow pack`, a compile and a short fuzz.
The in-game test shows achromatopsia on the world, the hand and the HUD.
The other seven effects, and several at once, are only covered by the unit tests.

```
marrow test .
```

The shader source is `shaders/color.frag`. After a change, compile it with
`glslangValidator -V --target-env vulkan1.0 shaders/color.frag -o assets/colorblindness/data/color.bin`.

## License

- Port code: MIT ([`LICENSE`](./LICENSE)).
- The pictures and names of the effects, matrices and shader design: MIT ([`LICENSE-UPSTREAM`](./LICENSE-UPSTREAM),
  [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)).
