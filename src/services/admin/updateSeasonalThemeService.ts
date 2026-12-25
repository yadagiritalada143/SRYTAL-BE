import SeasonalThemeModel from '../../model/seasonalThemeModel';
import { ISeasonalThemeConfig } from '../../interfaces/seasonalTheme';

export type UpdateSeasonalThemeInput = Pick<
    ISeasonalThemeConfig,
    | 'enabled'
    | 'theme'
    | 'intensity'
    | 'showSnowfall'
    | 'showSnowman'
    | 'showLights'
    | 'showBanner'
    | 'showFrost'
    | 'bannerText'
    | 'seasonalLogo'
>;

const updateSeasonalTheme = async (
    payload: UpdateSeasonalThemeInput
): Promise<ISeasonalThemeConfig> => {
    const updated = await SeasonalThemeModel.findOneAndUpdate(
        { scope: 'global' },
        {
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
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    return {
        scope: updated.scope,
        enabled: Boolean(updated.enabled),
        theme: updated.theme,
        intensity: updated.intensity,
        showSnowfall: updated.showSnowfall ?? true,
        showSnowman: updated.showSnowman,
        showLights: updated.showLights,
        showBanner: updated.showBanner,
        showFrost: updated.showFrost,
        bannerText: updated.bannerText ?? '',
        seasonalLogo: updated.seasonalLogo || '/logosnow.png',
        createdAt: updated.createdAt,
        updatedAt: updated.updatedAt
    };
};

export default { updateSeasonalTheme };
