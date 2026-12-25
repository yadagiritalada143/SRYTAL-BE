import SeasonalThemeModel from '../../../model/seasonalThemeModel';
import getSeasonalThemeService from '../../../services/common/getSeasonalThemeService';
import updateSeasonalThemeService from '../../../services/admin/updateSeasonalThemeService';
import {
    DEFAULT_SEASONAL_THEME,
    updateSeasonalThemeSchema
} from '../../../middlewares/schemas/seasonalThemeSchema';

jest.mock('../../../model/seasonalThemeModel', () => ({
    __esModule: true,
    default: {
        findOne: jest.fn(),
        findOneAndUpdate: jest.fn()
    }
}));

describe('Seasonal Theme API helpers', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('returns defaults when no seasonal theme document exists', async () => {
        (SeasonalThemeModel.findOne as jest.Mock).mockReturnValue({
            lean: jest.fn().mockResolvedValue(null)
        });

        const result = await getSeasonalThemeService.getSeasonalTheme();
        expect(result).toEqual(DEFAULT_SEASONAL_THEME);
    });

    it('returns stored config when document exists', async () => {
        (SeasonalThemeModel.findOne as jest.Mock).mockReturnValue({
            lean: jest.fn().mockResolvedValue({
                scope: 'global',
                enabled: true,
                theme: 'winter-snow',
                intensity: 'heavy',
                showSnowfall: false,
                showSnowman: true,
                showLights: false,
                showBanner: true,
                showFrost: true,
                bannerText: 'Happy New Year!',
                seasonalLogo: '/logosnow.png'
            })
        });

        const result = await getSeasonalThemeService.getSeasonalTheme();
        expect(result.enabled).toBe(true);
        expect(result.intensity).toBe('heavy');
        expect(result.showSnowfall).toBe(false);
        expect(result.showLights).toBe(false);
        expect(result.bannerText).toBe('Happy New Year!');
        expect(result.seasonalLogo).toBe('/logosnow.png');
    });

    it('upserts global seasonal theme on update', async () => {
        (SeasonalThemeModel.findOneAndUpdate as jest.Mock).mockReturnValue({
            lean: jest.fn().mockResolvedValue({
                scope: 'global',
                enabled: true,
                theme: 'winter-snow',
                intensity: 'medium',
                showSnowfall: true,
                showSnowman: true,
                showLights: true,
                showBanner: true,
                showFrost: true,
                bannerText: 'Winter Special',
                seasonalLogo: '/logosnow.png'
            })
        });

        const payload = {
            enabled: true,
            theme: 'winter-snow',
            intensity: 'medium' as const,
            showSnowfall: true,
            showSnowman: true,
            showLights: true,
            showBanner: true,
            showFrost: true,
            bannerText: 'Winter Special',
            seasonalLogo: '/logosnow.png'
        };

        const result = await updateSeasonalThemeService.updateSeasonalTheme(
            payload
        );

        expect(SeasonalThemeModel.findOneAndUpdate).toHaveBeenCalledWith(
            { scope: 'global' },
            {
                $set: {
                    scope: 'global',
                    ...payload
                }
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        expect(result.enabled).toBe(true);
    });

    it('allows only supported built-in seasonal logos', () => {
        expect(
            updateSeasonalThemeSchema.validate({
                enabled: true,
                seasonalLogo: '/logosnow.png'
            }).error
        ).toBeUndefined();

        expect(
            updateSeasonalThemeSchema.validate({
                enabled: true,
                seasonalLogo: '/logo.jpg'
            }).error
        ).toBeUndefined();

        expect(
            updateSeasonalThemeSchema.validate({
                enabled: true,
                seasonalLogo: 'https://example.com/other.png'
            }).error
        ).toBeDefined();
    });
});
