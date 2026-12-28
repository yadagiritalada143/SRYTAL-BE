"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const seasonalThemeModel_1 = __importDefault(require("../../model/seasonalThemeModel"));
const updateSeasonalTheme = async (payload) => {
    var _a, _b;
    const updated = await seasonalThemeModel_1.default.findOneAndUpdate({ scope: 'global' }, {
        $set: {
            scope: 'global',
            enabled: payload.enabled,
            theme: payload.theme,
            intensity: payload.intensity,
            showSnowfall: payload.showSnowfall,
            showSnowman: payload.showSnowman,
            showLights: payload.showLights,
            showBanner: payload.showBanner,
            showFrost: payload.showFrost,
            bannerText: payload.bannerText,
            seasonalLogo: payload.seasonalLogo || '/logosnow.png'
        }
    }, { upsert: true, new: true, setDefaultsOnInsert: true }).lean();
    return {
        scope: updated.scope,
        enabled: Boolean(updated.enabled),
        theme: updated.theme,
        intensity: updated.intensity,
        showSnowfall: (_a = updated.showSnowfall) !== null && _a !== void 0 ? _a : true,
        showSnowman: updated.showSnowman,
        showLights: updated.showLights,
        showBanner: updated.showBanner,
        showFrost: updated.showFrost,
        bannerText: (_b = updated.bannerText) !== null && _b !== void 0 ? _b : '',
        seasonalLogo: updated.seasonalLogo || '/logosnow.png',
        createdAt: updated.createdAt,
        updatedAt: updated.updatedAt
    };
};
exports.default = { updateSeasonalTheme };
