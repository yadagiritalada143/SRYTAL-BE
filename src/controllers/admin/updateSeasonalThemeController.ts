import { Request, Response } from 'express';
import { HTTP_STATUS } from '../../constants/commonErrorMessages';
import { SEASONAL_THEME_MESSAGES } from '../../middlewares/schemas/seasonalThemeSchema';
import updateSeasonalThemeService from '../../services/admin/updateSeasonalThemeService';

const updateSeasonalTheme = async (req: Request, res: Response): Promise<void> => {
    try {
        const seasonalTheme = await updateSeasonalThemeService.updateSeasonalTheme(
            req.body
        );
        res.status(HTTP_STATUS.OK).json({
            success: true,
            message: SEASONAL_THEME_MESSAGES.UPDATE_SUCCESS,
            seasonalTheme
        });
    } catch (error) {
        console.error(`Error updating seasonal theme: ${error}`);
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: SEASONAL_THEME_MESSAGES.UPDATE_ERROR
        });
    }
};

export default { updateSeasonalTheme };
