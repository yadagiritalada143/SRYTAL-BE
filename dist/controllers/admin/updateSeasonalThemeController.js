"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commonErrorMessages_1 = require("../../constants/commonErrorMessages");
const seasonalThemeSchema_1 = require("../../middlewares/schemas/seasonalThemeSchema");
const updateSeasonalThemeService_1 = __importDefault(require("../../services/admin/updateSeasonalThemeService"));
const updateSeasonalTheme = async (req, res) => {
    try {
        const seasonalTheme = await updateSeasonalThemeService_1.default.updateSeasonalTheme(req.body);
        res.status(commonErrorMessages_1.HTTP_STATUS.OK).json({
            success: true,
            message: seasonalThemeSchema_1.SEASONAL_THEME_MESSAGES.UPDATE_SUCCESS,
            seasonalTheme
        });
    }
    catch (error) {
        console.error(`Error updating seasonal theme: ${error}`);
        res.status(commonErrorMessages_1.HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: seasonalThemeSchema_1.SEASONAL_THEME_MESSAGES.UPDATE_ERROR
        });
    }
};
exports.default = { updateSeasonalTheme };
