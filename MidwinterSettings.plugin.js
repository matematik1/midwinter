/**
 * @name MidwinterSettings
 * @author matematik1
 * @description Settings for the midwinter theme: snow amount, background photo and garland. Needs the midwinter theme.
 * @version 1.0.0
 * @invite aErumZF58E
 * @website https://matematik1.github.io/midwinter/
 * @source https://github.com/matematik1/midwinter/blob/main/MidwinterSettings.plugin.js
 */

const panel = [
    {
        type: "category", id: "snow", name: "Snow", collapsible: true, shown: true,
        settings: [
            {type: "switch", id: "snow-on", name: "Falling snow", note: "Turn all falling snow on or off.", value: true},
            {type: "dropdown", id: "snow", name: "Snow amount", note: "From a few flakes to a blizzard.", value: "heavy", options: [{label: "Light", value: "light"}, {label: "Normal", value: "normal"}, {label: "Heavy", value: "heavy"}, {label: "Blizzard", value: "blizzard"}]},
            {type: "slider", id: "snow-speed", name: "Snow speed", note: "1 is the regular speed.", value: 1, min: 0.5, max: 3, step: 0.1, markers: [0.5, 1, 1.5, 2, 2.5, 3]},
            {type: "switch", id: "snow-front", name: "Snow in front", note: "Extra snow over the whole window, settings included. Only for heavy and blizzard.", value: true},
            {type: "switch", id: "snow-caps", name: "Snow on panels", note: "Snow caps and drifts lying on the panels.", value: true}
        ]
    },
    {
        type: "category", id: "background", name: "Background", collapsible: true, shown: true,
        settings: [
            {type: "dropdown", id: "photo", name: "Background", note: "Snowy church, mountain valley, room with a tree, or a plain dark color.", value: "church", options: [{label: "Snowy church", value: "church"}, {label: "Mountain valley", value: "valley"}, {label: "Room with a tree", value: "tree"}, {label: "No photo", value: "none"}]},
            {type: "switch", id: "clear-panels", name: "Clear panels", note: "Snow and photo show through the panels. Off makes them frosted glass.", value: true}
        ]
    },
    {
        type: "category", id: "garland", name: "Garland", collapsible: true, shown: true,
        settings: [
            {type: "switch", id: "garland", name: "Garland", note: "Garland along the top edge.", value: true},
            {type: "switch", id: "garland-twinkle", name: "Twinkling lights", note: "Soft twinkling of the garland.", value: true}
        ]
    }
];

module.exports = class MidwinterSettings {
    constructor(meta) {
        this.api = new BdApi(meta.name);
        this.values = {};
    }

    start() {
        this.values = this.api.Data.load("values") ?? {};
        this.apply();
    }

    stop() {
        this.api.DOM.removeStyle();
    }

    /* the theme reads --midwinter-* variables from :root */
    apply() {
        const known = panel.flatMap(category => category.settings).filter(setting => setting.id in this.values);
        const lines = known.map(setting => `--midwinter-${setting.id}: ${this.values[setting.id]};`);
        this.api.DOM.removeStyle();
        this.api.DOM.addStyle(`:root { ${lines.join(" ")} }`);
    }

    getSettingsPanel() {
        return this.api.UI.buildSettingsPanel({
            settings: panel.map(category => ({
                ...category,
                settings: category.settings.map(setting => ({...setting, value: this.values[setting.id] ?? setting.value}))
            })),
            onChange: (category, id, value) => {
                this.values[id] = value;
                this.api.Data.save("values", this.values);
                this.apply();
            }
        });
    }
};
