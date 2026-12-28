"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const seasonalThemeModel_1 = __importDefault(require("../../model/seasonalThemeModel"));
const seasonalThemeSchema_1 = require("../../middlewares/schemas/seasonalThemeSchema");
const getSeasonalTheme = async () => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    const doc = await seasonalThemeModel_1.default.findOne({ scope: 'global' }).lean();
    if (!doc) {
        return Object.assign({}, seasonalThemeSchema_1.DEFAULT_SEASONAL_THEME);
    }
    return {
        scope: (_a = doc.scope) !== null && _a !== void 0 ? _a : 'global',
        enabled: Boolean(doc.enabled),
        theme: (_b = doc.theme) !== null && _b !== void 0 ? _b : 'winter-snow',
        intensity: (_c = doc.intensity) !== null && _c !== void 0 ? _c : 'medium',
        showSnowfall: (_d = doc.showSnowfall) !== null && _d !== void 0 ? _d : true,
        showSnowman: (_e = doc.showSnowman) !== null && _e !== void 0 ? _e : true,
        showLights: (_f = doc.showLights) !== null && _f !== void 0 ? _f : true,
        showBanner: (_g = doc.showBanner) !== null && _g !== void 0 ? _g : true,
        showFrost: (_h = doc.showFrost) !== null && _h !== void 0 ? _h : true,
        bannerText: (_j = doc.bannerText) !== null && _j !== void 0 ? _j : '',
        seasonalLogo: doc.seasonalLogo || '/logosnow.png',
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt
    };
};
exports.default = { getSeasonalTheme };
