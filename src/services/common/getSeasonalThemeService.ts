import SeasonalThemeModel from '../../model/seasonalThemeModel';
import { DEFAULT_SEASONAL_THEME } from '../../middlewares/schemas/seasonalThemeSchema';
import { ISeasonalThemeConfig } from '../../interfaces/seasonalTheme';

const getSeasonalTheme = async (): Promise<ISeasonalThemeConfig> => {
    const doc = await SeasonalThemeModel.findOne({ scope: 'global' }).lean();
    if (!doc) {
        return { ...DEFAULT_SEASONAL_THEME };
    }

    return {
        scope: doc.scope ?? 'global',
        enabled: Boolean(doc.enabled),
        theme: doc.theme ?? 'winter-snow',
        intensity: doc.intensity ?? 'medium',
        showSnowfall: doc.showSnowfall ?? true,
        showSnowman: doc.showSnowman ?? true,
        showLights: doc.showLights ?? true,
        showBanner: doc.showBanner ?? true,
        showFrost: doc.showFrost ?? true,
        bannerText: doc.bannerText ?? '',
        seasonalLogo: doc.seasonalLogo || '/logosnow.png',
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt
    };
};

export default { getSeasonalTheme };
