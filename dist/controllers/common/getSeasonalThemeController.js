"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commonErrorMessages_1 = require("../../constants/commonErrorMessages");
const seasonalThemeSchema_1 = require("../../middlewares/schemas/seasonalThemeSchema");
const getSeasonalThemeService_1 = __importDefault(require("../../services/common/getSeasonalThemeService"));
const getSeasonalTheme = async (_req, res) => {
    try {
        const seasonalTheme = await getSeasonalThemeService_1.default.getSeasonalTheme();
        res.status(commonErrorMessages_1.HTTP_STATUS.OK).json({
            success: true,
            message: seasonalThemeSchema_1.SEASONAL_THEME_MESSAGES.FETCH_SUCCESS,
            seasonalTheme
        });
    }
    catch (error) {
        console.error(`Error fetching seasonal theme: ${error}`);
        res.status(commonErrorMessages_1.HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: seasonalThemeSchema_1.SEASONAL_THEME_MESSAGES.FETCH_ERROR
        });
    }
};
exports.default = { getSeasonalTheme };
