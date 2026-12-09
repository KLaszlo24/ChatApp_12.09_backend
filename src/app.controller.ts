import { Controller, Get, Render, Post, Param, Body } from '@nestjs/common';
import { AppService } from './app.service.js';
import { sendMessageDTO } from './dtos/sendMessage.dto.js';
import { LikedDTO } from './dtos/liked.dto.js';
import { channel } from 'diagnostics_channel';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }

  @Get('/channels/:id')
  getchannel(@Param('id') channelId:string){
    return this.appService.getChannel(Number(channelId))
  }

  @Post('/channel/:id/send')
  sendMessageToChannel(@Param('id') channelId: string, 
  @Body() body: sendMessageDTO){
    return this.appService.sendMessageToChannel(body.senderId, Number(channelId), body.content)
  }

  @Post('/messages/:id/like')
  likedMessage(@Param('id') messageId: string, @Body() body: LikedDTO){
    return this.appService.LikedMessage(Number(messageId), body.userId)
  }
  @Post('/messages/:id/unlike')
  unlikedMessage(@Param('id') messageId: string, @Body() body: LikedDTO){
    return this.appService.unLikedMessage(Number(messageId), body.userId)
  }
}
