import PlayerModel from "../models/player-model";
import StatisticsModel from "../models/statistics-model";
import fs from 'fs/promises';

const database: PlayerModel[] = JSON.parse(await fs.readFile('./src/data/players.json', 'utf-8'));

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
    const player = database.find((player) => player.id === id);
    return player;
};

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database;
};

export const createPlayer = async (player: PlayerModel): Promise<PlayerModel> => {
    let newId = 0
    if(database.length > 0) {
       newId = database[database.length - 1].id + 1;
    } else {
       newId = 1;
    }

    const newPlayer = { ...player, id: newId };
    database.push(newPlayer);
    return newPlayer;
};

export const deletePlayer = async (id: number) => {
    const index = database.findIndex((player) => player.id === id);

    if (index !== -1) {
        database.splice(index, 1);
        return { message: 'Player deleted successfully' };
    } else {
        throw new Error('Player not found');
    }
};

export const updatePlayerStatistics = async (id: number, statistics: Partial<StatisticsModel>): Promise<PlayerModel> => {
    const playerIndex = database.findIndex((player) => player.id === id);

    if (playerIndex !== -1) {
        database[playerIndex].statistics = {
            ...database[playerIndex].statistics,
            ...statistics
        }
        return database[playerIndex];
    } else {
        throw new Error('Player not found');
    };
};
