import { IsInt } from "class-validator";

export class LikedDTO{
    @IsInt()
    userId: number
}