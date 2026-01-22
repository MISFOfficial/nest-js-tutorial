import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hurree I so excited to learning new technology for the backend after the Express js now in the NestJs.';
  }
}
