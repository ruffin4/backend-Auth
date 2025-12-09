export interface ResponseInterface {
    message: string;
    data?: any;
    status: number;
    page?: number;
    limit?: number;
    total?: number;
}
