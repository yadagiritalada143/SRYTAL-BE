import Joi from 'joi';

export const ALLOWED_SEASONAL_LOGOS = ['/logosnow.png', '/logo.jpg'] as const;

export const DEFAULT_SEASONAL_THEME = {
    scope: 'global',
    enabled: false,
    theme: 'winter-snow',
    intensity: 'medium' as const,
    showSnowfall: true,
    showSnowman: true,
    showLights: true,
    showBanner: true,
    showFrost: true,
    bannerText: '',
    seasonalLogo: '/logosnow.png'
};

export const SEASONAL_THEME_MESSAGES = {
    FETCH_SUCCESS: 'Seasonal theme configuration fetched successfully.',
    FETCH_ERROR: 'Error occurred while fetching seasonal theme configuration.',
    UPDATE_SUCCESS: 'Seasonal theme configuration updated successfully.',
    UPDATE_ERROR: 'Error occurred while updating seasonal theme configuration.'
};

export const updateSeasonalThemeSchema = Joi.object({
    enabled: Joi.boolean().required(),
    theme: Joi.string().trim().valid('winter-snow').default('winter-snow'),
    intensity: Joi.string().valid('light', 'medium', 'heavy').default('medium'),
    showSnowfall: Joi.boolean().default(true),
    showSnowman: Joi.boolean().default(true),
    showLights: Joi.boolean().default(true),
    showBanner: Joi.boolean().default(true),
    showFrost: Joi.boolean().default(true),
    bannerText: Joi.string().trim().allow('').max(140).default(''),
    seasonalLogo: Joi.string()
        .trim()
        .valid(...ALLOWED_SEASONAL_LOGOS)
        .default('/logosnow.png')
}).required();
