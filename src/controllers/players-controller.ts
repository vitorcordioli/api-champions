import { Request, Response } from 'express';
import * as playerService from '../services/players-services';
import { DataResponse } from '../models/data-response-model';
import PlayerModel from '../models/player-model';
import StatisticsModel from '../models/statistics-model';

export const getPlayer = async (req: Request, res: Response) => {
    const data: DataResponse<PlayerModel[]> = await playerService.getPlayerService();
    res.status(data.statusCode).json(data.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const data: DataResponse<PlayerModel> = await playerService.getPlayerByIdService(id);
    res.status(data.statusCode).json(data.body);
};

export const postPlayer = async (req: Request, res: Response) => {
    const player = req.body as PlayerModel;
    const data: DataResponse<PlayerModel> = await playerService.postPlayerService(player);
    res.status(data.statusCode).json(data.body);
};

export const deletePlayer = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const data = await playerService.deletePlayerService(id);
    res.status(data.statusCode).json(data.body);
};

export const patchPlayer = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const statistics: Partial<StatisticsModel> = req.body;
    const data = await playerService.patchPlayerService(id, statistics);
    res.status(data.statusCode).json(data.body);
}