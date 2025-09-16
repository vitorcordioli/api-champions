import { StatusCode } from "../utils/http-helper";
import * as clubsRepository from "../repositories/clubs-repository";

export const getClubsService = async () => {
    const data = await clubsRepository.findAllClubs();

    if (!data || Object.keys(data).length === 0) {
       return { statusCode: StatusCode.NOT_FOUND, body: 'Clubs not found' };
    } else {
       return { statusCode: StatusCode.OK, body: data };
    };
};