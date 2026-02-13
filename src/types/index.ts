export type Country = {
    code: string;
    name: string;
}
export type City = {
    name: string;
    country: string;
}

export type Weather = {
    name: string;
    country: string;
    temp: number;
    humidity: number;
    speed: number;
    description: string;
    icon: string;
}