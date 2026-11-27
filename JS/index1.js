let competent_number = 0;
const marks = [85,64,91,48,72];
let highest = marks[0];
let total = 0;
for(const mark of marks){
    //Calculation of highest 
    if(mark > highest){
        highest = mark;
    }
   // Finding competent solvers
   if(mark >= 70){
    competent_number++;
   }
   //Average calculation
   total = total + mark;

    }
    let avg = total / marks.length;
    console.log("The highest mark is :"+highest);
    console.log("The average mark is :"+avg);
    console.log("The number of competent students are: "+competent_number);
    
    

