import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserController } from './user/user.controller';
import { JahinService } from './jahin/jahin.service';
import { JahinController } from './jahin/jahin.controller';
import { StudentModule } from './student/student.module';


@Module({
  imports: [StudentModule],
  controllers: [AppController, UserController, JahinController],
  providers: [AppService, JahinService],
})
export class AppModule {}
