import { Request, Response } from 'express';
import { HTTP_STATUS } from '../../constants/commonErrorMessages';
import { SEASONAL_THEME_MESSAGES } from '../../middlewares/schemas/seasonalThemeSchema';
import getSeasonalThemeService from '../../services/common/getSeasonalThemeService';

const getSeasonalTheme = async (_req: Request, res: Response): Promise<void> => {
    try {
        const seasonalTheme = await getSeasonalThemeService.getSeasonalTheme();
        res.status(HTTP_STATUS.OK).json({
            success: true,
            message: SEASONAL_THEME_MESSAGES.FETCH_SUCCESS,
            seasonalTheme
        });
    } catch (error) {
        console.error(`Error fetching seasonal theme: ${error}`);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: SEASONAL_THEME_MESSAGES.FETCH_ERROR
        });
    }
};

export default { getSeasonalTheme };
