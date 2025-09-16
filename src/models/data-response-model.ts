export interface DataResponse<T> {
    statusCode: number;
    body: T | T[] | string;
};