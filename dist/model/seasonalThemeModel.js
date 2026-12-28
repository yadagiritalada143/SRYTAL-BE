"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const SeasonalThemeSchema = new mongoose_1.default.Schema({
    scope: {
        type: mongoose_1.default.Schema.Types.String,
        required: true,
        unique: true,
        default: 'global'
    },
    enabled: {
        type: mongoose_1.default.Schema.Types.Boolean,
        required: true,
        default: false
    },
    theme: {
        type: mongoose_1.default.Schema.Types.String,
        required: true,
        default: 'winter-snow',
        trim: true
    },
    intensity: {
        type: mongoose_1.default.Schema.Types.String,
        enum: ['light', 'medium', 'heavy'],
        required: true,
        default: 'medium'
    },
    showSnowfall: {
        type: mongoose_1.default.Schema.Types.Boolean,
        required: true,
        default: true
    },
    showSnowman: {
        type: mongoose_1.default.Schema.Types.Boolean,
        required: true,
        default: true
    },
    showLights: {
        type: mongoose_1.default.Schema.Types.Boolean,
        required: true,
        default: true
    },
    showBanner: {
        type: mongoose_1.default.Schema.Types.Boolean,
        required: true,
        default: true
    },
    showFrost: {
        type: mongoose_1.default.Schema.Types.Boolean,
        required: true,
        default: true
    },
    bannerText: {
        type: mongoose_1.default.Schema.Types.String,
        default: '',
        trim: true,
        maxlength: 140
    },
    seasonalLogo: {
        type: mongoose_1.default.Schema.Types.String,
        default: '/logosnow.png',
        trim: true
    }
}, {
    collection: 'seasonal-theme-settings',
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: { virtuals: true }
});
const SeasonalThemeModel = mongoose_1.default.model('SeasonalTheme', SeasonalThemeSchema);
exports.default = SeasonalThemeModel;
