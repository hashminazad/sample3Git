alert("enter the marks")
let social = Number(prompt("Enter your Social mark:"));
let math = Number(prompt("Enter your Math mark:"));
let science = Number(prompt("Enter your Science mark:"));
let english = Number(prompt("Enter your English mark:"));
let malayalam = Number(prompt("Enter your Malayalam mark:"));
//total
let total=social+math+science+english+malayalam;
//average
let average=total/5;
//grade
let grade="";
if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }
   alert(` Total Marks:  ${total}   |   Average Marks:  ${average}   |    Grade:  ${grade}`);
