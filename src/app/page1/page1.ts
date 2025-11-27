import { Component,signal,computed, OnInit } from '@angular/core';

@Component({
  selector: 'app-page1',
  imports: [],
  templateUrl: './page1.html',
  styleUrl: './page1.css',
})

export class Page1 implements OnInit {
  username=signal('')
  
  //understaning that signals are reactive in nature
  a=11
  b=12
  sum=this.a+this.b
  a1=signal(11)
  b1=signal(12)
  sum1=computed(()=>this.a1()+this.b1())

  ngOnInit(): void {
    console.log('value of a and b: ',this.a,',',this.b);
    console.log('Sum of a and b =',this.sum);
    this.a=31
    console.log('Update value of a: ',this.a);
    console.log('Updated Sum of a and b =',this.sum, ' (remains unchanged as signals are not used here)');

    console.log('value of a1 and b1: ',this.a1(),',',this.b1());
    console.log('Sum of a1 and b1 =',this.sum1());
    this.a1.set(31)
    console.log('Update value of a1: ',this.a1());
    console.log('Updated Sum of a1 and b1 =',this.sum1(), ' (Changed as signals are used here)');
  }


  
  colors=signal(["Blue","Green"]) 
  normalCnt=0;


  signalCnt=signal(0); //signal variable
  incrementSignal(){
    this.signalCnt.update((c: number)=>c+1)
    console.log('Signal count =', this.signalCnt());
  }
  // this.colors.update((values: string)=>[...values,"Red"])
  //   console.log(this.colors())

  incrementNormal(){
    this.normalCnt++
    console.log('Normal count =', this.normalCnt);
  }

  doubleCount = computed(() => this.signalCnt() * 2);

  


}
