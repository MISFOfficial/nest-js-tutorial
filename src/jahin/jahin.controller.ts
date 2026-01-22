import { Controller, Get, Param } from '@nestjs/common';
import { JahinService } from './jahin.service';

@Controller('jahin')
export class JahinController {
    constructor(private readonly Jahin:JahinService){}

    @Get()
    getFateen(){
        return this.Jahin.getFateen()
    }


    @Get(':id')
    getFateenById(@Param('id') id:string){
        return this.Jahin.getFateenById(Number(id))
    }
}
