import PlayerModel from "../models/player-model";
import StatisticsModel from "../models/statistics-model";
import * as playerRepository from "../repositories/players-repository";
import { StatusCode } from "../utils/http-helper";


export const getPlayerService = async () => {
    const data = await playerRepository.findAllPlayers();

    if (!data || Object.keys(data).length === 0) {
       return { statusCode: StatusCode.NOT_FOUND, body: 'Player not found' };
    } else {
       return { statusCode: StatusCode.OK, body: data };
    }

};

export const getPlayerByIdService = async (id: number) => {
    const data = await playerRepository.findPlayerById(id);

    if (!data || Object.keys(data).length === 0) {
        return { statusCode: StatusCode.NOT_FOUND, body: 'Player not found' };
    } else {
        return { statusCode: StatusCode.OK, body: data };
    }
};

export const postPlayerService = async (player: PlayerModel) => {
    const data = await playerRepository.createPlayer(player);
    
    if (!data || Object.keys(data).length === 0) {
        return { statusCode: StatusCode.BAD_REQUEST, body: 'Error creating player' };
    } else {
        return { statusCode: StatusCode.CREATED, body: data };
    }
};

export const deletePlayerService = async (id: number) => {
    const data = await playerRepository.deletePlayer(id);

    if (!data || Object.keys(data).length === 0) {
        return { statusCode: StatusCode.NOT_FOUND, body: 'Player not found' };
    } else {
        return { statusCode: StatusCode.OK, body: data };
    };
};

export const patchPlayerService = async (id: number, statistics: Partial<StatisticsModel>) => {
    const data = await playerRepository.updatePlayerStatistics(id, statistics);

    if (!data || Object.keys(data).length === 0) {
        return { statusCode: StatusCode.NOT_FOUND, body: 'Player not found' };
    } else {
        return { statusCode: StatusCode.OK, body: data };
    };
};