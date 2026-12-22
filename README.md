# midwinter

Затишна новорічна тема для [BetterDiscord](https://betterdiscord.app): темне дерево, бурштинові вогники, сніг і гірлянда. Зроблена на основі мінімалістичної теми [midnight](https://github.com/refact0r/midnight-discord) від refact0r.

*A cozy new year theme for BetterDiscord, based on midnight.*

![Вигляд теми](assets/preview.png)

<sub>Знімок тестової сторінки зі стилями Discord.</sub>

## Встановлення

1. Завантаж [midwinter.theme.css](https://github.com/matematik1/midwinter/raw/main/midwinter.theme.css) (правою кнопкою → «Зберегти як»).
2. Поклади файл у теку тем: Discord → Налаштування → BetterDiscord → Themes → кнопка з текою.
3. Вимкни midnight та інші теми й увімкни **midwinter**.

## Налаштування

Усе змінюється на початку файлу `midwinter.theme.css`.

| Параметр | Значення | Що робить |
| --- | --- | --- |
| `--snow` | `on` / `off` | сніг за панелями |
| `--snow-speed` | `0.5` … `2` | швидкість снігу |
| `--snow-opacity` | `0` … `1` | помітність снігу |
| `--garland` | `on` / `off` | гірлянда вгорі вікна |
| `--garland-twinkle` | `on` / `off` | мерехтіння вогників |
| `--snow-caps` | `on` / `off` | сніг на панелях |
| `--clear-panels` | `on` / `off` | `on`: крізь панелі видно сніг і фото, `off`: матове скло |
| `--background-image-url` | `church.webp`, `valley.webp`, `tree.webp` або своє посилання | фото на фоні |
| `--dms-icon-svg-url` | `tree.svg`, `snowflake.svg` | іконка головної кнопки |

Далі у файлі є кольори та звичайні параметри midnight.

### Якщо Discord підгальмовує

Сніг і гірлянда зупиняються, коли вікно Discord неактивне. Якщо цього мало, постав `--snow: off` і `--panel-blur: off`.

## Автори й ліцензії

- Код: MIT, див. [LICENSE](LICENSE). Файл теми походить від midnight, © refact0r, MIT.
- `church.webp`: фото [Livia](https://unsplash.com/photos/NEFZEwCTyb0), Unsplash License.
- `valley.webp`: фото [Berny Steiner](https://unsplash.com/photos/7Ris8OCh9Nw), Unsplash License.
- `tree.webp`: фото [Altered Reality](https://stocksnap.io/photo/bokeh-holiday-CWF71OUT9U), CC0.
- Сніг, гірлянда та іконки намальовані для цієї теми.
