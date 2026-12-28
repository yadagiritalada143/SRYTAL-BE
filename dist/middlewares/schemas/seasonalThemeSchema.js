"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSeasonalThemeSchema = exports.SEASONAL_THEME_MESSAGES = exports.DEFAULT_SEASONAL_THEME = exports.ALLOWED_SEASONAL_LOGOS = void 0;
const joi_1 = __importDefault(require("joi"));
exports.ALLOWED_SEASONAL_LOGOS = ['/logosnow.png', '/logo.jpg'];
exports.DEFAULT_SEASONAL_THEME = {
    scope: 'global',
    enabled: false,
    theme: 'winter-snow',
    intensity: 'medium',
    showSnowfall: true,
    showSnowman: true,
    showLights: true,
    showBanner: true,
    showFrost: true,
    bannerText: '',
    seasonalLogo: '/logosnow.png'
};
exports.SEASONAL_THEME_MESSAGES = {
    FETCH_SUCCESS: 'Seasonal theme configuration fetched successfully.',
    FETCH_ERROR: 'Error occurred while fetching seasonal theme configuration.',
    UPDATE_SUCCESS: 'Seasonal theme configuration updated successfully.',
    UPDATE_ERROR: 'Error occurred while updating seasonal theme configuration.'
};
exports.updateSeasonalThemeSchema = joi_1.default.object({
    enabled: joi_1.default.boolean().required(),
    theme: joi_1.default.string().trim().valid('winter-snow').default('winter-snow'),
    intensity: joi_1.default.string().valid('light', 'medium', 'heavy').default('medium'),
    showSnowfall: joi_1.default.boolean().default(true),
    showSnowman: joi_1.default.boolean().default(true),
    showLights: joi_1.default.boolean().default(true),
    showBanner: joi_1.default.boolean().default(true),
    showFrost: joi_1.default.boolean().default(true),
    bannerText: joi_1.default.string().trim().allow('').max(140).default(''),
    seasonalLogo: joi_1.default.string()
        .trim()
        .valid(...exports.ALLOWED_SEASONAL_LOGOS)
        .default('/logosnow.png')
}).required();
