import mongoose, { Schema } from 'mongoose';
import { ISeasonalThemeConfig } from '../interfaces/seasonalTheme';

const SeasonalThemeSchema: Schema = new mongoose.Schema(
    {
        scope: {
            type: mongoose.Schema.Types.String,
            required: true,
            unique: true,
            default: 'global'
        },
        enabled: {
            type: mongoose.Schema.Types.Boolean,
            required: true,
            default: false
        },
        theme: {
            type: mongoose.Schema.Types.String,
            required: true,
            default: 'winter-snow',
            trim: true
        },
        intensity: {
            type: mongoose.Schema.Types.String,
            enum: ['light', 'medium', 'heavy'],
            required: true,
            default: 'medium'
        },
        showSnowfall: {
            type: mongoose.Schema.Types.Boolean,
            required: true,
            default: true
        },
        showSnowman: {
            type: mongoose.Schema.Types.Boolean,
            required: true,
            default: true
        },
        showLights: {
            type: mongoose.Schema.Types.Boolean,
            required: true,
            default: true
        },
        showBanner: {
            type: mongoose.Schema.Types.Boolean,
            required: true,
            default: true
        },
        showFrost: {
            type: mongoose.Schema.Types.Boolean,
            required: true,
            default: true
        },
        bannerText: {
            type: mongoose.Schema.Types.String,
            default: '',
            trim: true,
            maxlength: 140
        },
        seasonalLogo: {
            type: mongoose.Schema.Types.String,
            default: '/logosnow.png',
            trim: true
        }
    },
    {
        collection: 'seasonal-theme-settings',
        timestamps: true,
        toObject: { virtuals: true },
        toJSON: { virtuals: true }
    }
);

const SeasonalThemeModel = mongoose.model<ISeasonalThemeConfig>(
    'SeasonalTheme',
    SeasonalThemeSchema
);

export default SeasonalThemeModel;
