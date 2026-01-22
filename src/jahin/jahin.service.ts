import { Get, Injectable } from '@nestjs/common';

@Injectable()
export class JahinService {
    private fateen = [
        {id:1, name: "Jarif Hussain Fateen", Father: "Muksitul Islam"},
        {id:2, name: "Next", Father: "Muksitul Islam"}
    ]


    getFateen(){
        return this.fateen
    }

    
    getFateenById(id: number){
        return this.fateen.find((him)=> him.id===id)
    }
}
