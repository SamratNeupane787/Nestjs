import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { text } from 'stream/consumers';

@Injectable()
export class TweetService {
  constructor(private readonly userService : UsersService){}
  tweets:{
    text: string,
    date:Date, 
    userId: number
  }[]=
    [{
      text:'Some tweet',
      date: new Date('2025-11-12'),
      userId:1
    },{
       text:'Some other tweet',
      date: new Date('2025-11-13'),
      userId:1
    },{
       text:'Some other tweet',
      date: new Date('2025-11-13'),
      userId:2
    }]


    getTweets(userId: number){
      const user = this.userService.getUserById(userId)
      const tweets=  this.tweets.filter(t => t.userId == userId)
      const response = tweets.map((item)=>{
       return{ text: item.text,
        name: user?.name,
        date: item.date}
      })

      return response
    }
  
}
