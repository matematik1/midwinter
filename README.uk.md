# midwinter

[English](README.md)

Новорічна тема для BetterDiscord: темна зимова ніч, теплі вогники, багато снігу й гірлянда. Зроблена на основі midnight від refact0r.

![midwinter у Discord](assets/screenshot.webp)

<sub>midwinter на сервері LIGALIZ. [Заходь до нас у Discord](https://discord.gg/aErumZF58E).</sub>

## Встановлення

1. Завантаж тему зі [сторінки midwinter](https://matematik1.github.io/midwinter/).
2. Поклади файл у теку тем: налаштування Discord → BetterDiscord → Themes → кнопка з текою.
3. Вимкни інші теми й увімкни **midwinter**.

## Вікно налаштувань

Сніг увімкнути чи вимкнути, чотири пресети снігу (light, normal, heavy, blizzard), швидкість, чотири фони (церква, долина, ялинка, без фото), прозорі панелі й гірлянда.

У BetterDiscord 1.14.5 налаштувань для тем ще немає, тому для цього є маленький плагін:

1. Завантаж `MidwinterSettings.plugin.js` зі [сторінки midwinter](https://matematik1.github.io/midwinter/).
2. Поклади його в теку плагінів: налаштування Discord → BetterDiscord → Plugins → кнопка з текою.
3. Увімкни **MidwinterSettings** і натисни на шестерню.

Ті самі налаштування вже записані й у самій темі, у форматі, який BetterDiscord зараз додає. Коли у твоїй версії кнопка налаштувань з'явиться біля самої теми, плагін можна видалити.

## Параметри у файлі

Вибране у вікні налаштувань має перевагу над значеннями у файлі.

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
