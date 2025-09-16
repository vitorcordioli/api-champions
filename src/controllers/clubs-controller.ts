import { Request, Response } from 'express';
import * as clubsService from '../services/clubs-service';

export const getClubs = async (req: Request, res: Response) => {
    const data = await clubsService.getClubsService();
    res.status(data.statusCode).json(data.body);
};