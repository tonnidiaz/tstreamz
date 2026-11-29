export type Car = {
    make: string;
    model: string;
    speed: number;
}
export type User = {
    username: string;
    companyId?: string;
    cars: Car[]
}