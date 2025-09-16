import { ClubModel } from "../models/club-model";
import fs from 'fs/promises';

const database: ClubModel[] = JSON.parse(await fs.readFile('./src//data/clubs.json', 'utf-8'));

export const findAllClubs = async (): Promise<ClubModel[]> => {
    return database;
};