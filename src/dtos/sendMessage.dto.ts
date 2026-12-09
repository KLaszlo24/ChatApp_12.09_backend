import { IsInt, IsString } from "class-validator"

export class sendMessageDTO{
    @IsInt()
    senderId : number
    @IsString()
    content: string
}