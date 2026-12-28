export type SnowIntensity = 'light' | 'medium' | 'heavy';

export interface ISeasonalThemeConfig {
    scope: string;
    enabled: boolean;
    theme: string;
    intensity: SnowIntensity;
    showSnowfall: boolean;
    showSnowman: boolean;
    showLights: boolean;
    showBanner: boolean;
    showFrost: boolean;
    bannerText: string;
    seasonalLogo: string;
    createdAt?: Date;
    updatedAt?: Date;
}
