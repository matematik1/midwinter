# midwinter

A new year theme for [BetterDiscord](https://betterdiscord.app): a dark winter night, warm lights, heavy snow and a garland. Based on [midnight](https://github.com/refact0r/midnight-discord) by refact0r.

[Ukrainian version](README.uk.md)

![midwinter in Discord](assets/screenshot.webp)

<sub>midwinter on the LIGALIZ server. [Join us on Discord](https://discord.gg/aErumZF58E).</sub>

![Theme preview](assets/preview.png)

<sub>A test page that uses Discord's styles.</sub>

## Install

1. Download the theme from [the midwinter page](https://matematik1.github.io/midwinter/).
2. Put it in your themes folder: Discord settings → BetterDiscord → Themes → folder button.
3. Turn off other themes and turn on **midwinter**.

## Settings window

Snow on or off, four snow presets (light, normal, heavy, blizzard), snow speed, four backgrounds (church, valley, tree, no photo), clear panels and the garland.

BetterDiscord 1.14.5 has no settings for themes yet, so there is a small plugin for it:

1. Download `MidwinterSettings.plugin.js` from [the midwinter page](https://matematik1.github.io/midwinter/).
2. Put it in your plugins folder: Discord settings → BetterDiscord → Plugins → folder button.
3. Turn on **MidwinterSettings** and click its gear button.

The theme also declares the same settings in the format that BetterDiscord is building in. Once your version shows a settings button on the theme itself, you can delete the plugin.

## Options

You can also set everything by hand. Values picked in the settings window win. Open `midwinter.theme.css` and edit the values at the top. Colors and the regular midnight options are below them.

| Option | Values | What it does |
| --- | --- | --- |
| `--snow` | `on` / `off` | all falling snow |
| `--snow-speed` | `0.5` … `2` | snow speed |
| `--snow-opacity` | `0` … `1` | snow behind the panels |
| `--snow-front` | `on` / `off` | extra snow in front of everything, settings included |
| `--snow-front-opacity` | `0` … `1` | front snow visibility |
| `--snow-caps` | `on` / `off` | snow lying on the panels |
| `--garland` | `on` / `off` | garland along the top edge |
| `--garland-twinkle` | `on` / `off` | twinkling lights |
| `--clear-panels` | `on` / `off` | `off` turns the panels into frosted glass |
| `--background-image-url` | `church.webp`, `valley.webp`, `tree.webp` | background photo, any image link works |
| `--dms-icon-svg-url` | `tree.svg`, `snowflake.svg` | home button icon |

**If Discord feels slow**, set `--snow-front: off` first, then `--snow: off` and `--panel-blur: off`. All animations pause when the Discord window is not focused, and they are off when your system asks for reduced motion.

## Credits and licenses

- Code: MIT, see [LICENSE](LICENSE). The theme loads midnight, © refact0r, MIT, and its theme file is derived from it.
- `church.webp`: photo by [Livia](https://unsplash.com/photos/NEFZEwCTyb0), Unsplash License.
- `valley.webp`: photo by [Berny Steiner](https://unsplash.com/photos/7Ris8OCh9Nw), Unsplash License.
- `tree.webp`: photo by [Altered Reality](https://stocksnap.io/photo/bokeh-holiday-CWF71OUT9U), CC0, recolored to night blue.
- Snow, garland and icons were drawn for this theme.
