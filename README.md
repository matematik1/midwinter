# midwinter

A new year theme for [BetterDiscord](https://betterdiscord.app): a dark winter night, warm lights, heavy snow and a garland. Based on [midnight](https://github.com/refact0r/midnight-discord) by refact0r.

[Українською](#українською)

![Theme preview](assets/preview.png)

<sub>Captured on a test page that uses Discord's styles.</sub>

## Install

1. Download [midwinter.theme.css](https://github.com/matematik1/midwinter/raw/main/midwinter.theme.css) (right click, "Save link as").
2. Put it in your themes folder: Discord settings → BetterDiscord → Themes → folder button.
3. Turn off other themes and turn on **midwinter**.

## Options

Open `midwinter.theme.css` and edit the values at the top. Colors and the regular midnight options are below them.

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
- `tree.webp`: photo by [Altered Reality](https://stocksnap.io/photo/bokeh-holiday-CWF71OUT9U), CC0.
- Snow, garland and icons were drawn for this theme.

---

## Українською

Новорічна тема для BetterDiscord: темна зимова ніч, теплі вогники, багато снігу й гірлянда. Зроблена на основі midnight від refact0r.

### Встановлення

1. Завантаж [midwinter.theme.css](https://github.com/matematik1/midwinter/raw/main/midwinter.theme.css) (правою кнопкою → «Зберегти посилання як»).
2. Поклади файл у теку тем: налаштування Discord → BetterDiscord → Themes → кнопка з текою.
3. Вимкни інші теми й увімкни **midwinter**.

### Налаштування

| Параметр | Значення | Що робить |
| --- | --- | --- |
| `--snow` | `on` / `off` | увесь сніг, що падає |
| `--snow-speed` | `0.5` … `2` | швидкість снігу |
| `--snow-opacity` | `0` … `1` | сніг за панелями |
| `--snow-front` | `on` / `off` | додатковий сніг поверх усього, разом із налаштуваннями |
| `--snow-front-opacity` | `0` … `1` | помітність переднього снігу |
| `--snow-caps` | `on` / `off` | сніг, що лежить на панелях |
| `--garland` | `on` / `off` | гірлянда вгорі вікна |
| `--garland-twinkle` | `on` / `off` | мерехтіння вогників |
| `--clear-panels` | `on` / `off` | `off` робить панелі матовим склом |
| `--background-image-url` | `church.webp`, `valley.webp`, `tree.webp` | фото на фоні, підійде будь-яке посилання |
| `--dms-icon-svg-url` | `tree.svg`, `snowflake.svg` | іконка головної кнопки |

**Якщо Discord підгальмовує**, спершу постав `--snow-front: off`, потім `--snow: off` і `--panel-blur: off`. Коли вікно Discord неактивне, анімації зупиняються.
