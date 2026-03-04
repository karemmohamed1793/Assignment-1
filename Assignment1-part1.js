//Q1

{
    var text = "123"
    console.log(Number(text) + 7);
}

//Q2

{
    var value = ""
    if(!Boolean(value))
    {
        console.log("Invalid");
    }
}

//Q3
{
    for(var i = 1 ; i < 11 ; i++)
    {
        if(i%2 == 1)
        {
            console.log(i)
        }
        else
            continue
    }
}

//Q4

{
    let arr = [1,2,3,4,5,6]
    let result = arr.filter((e,i)=>{if (e % 2 == 0) return e})
    console.log(result);
}

//Q5

{
    var arr1 = [1,2,3]
    var arr2 = [4,5,6]
    var arr3 = [...arr1,...arr2]
    console.log(arr3);
}

//Q6

{
    var key = 2
    switch (key) {
        case 1:
            console.log("Sunday");
            break;
        case 2:
            console.log("Monday");
            break;
        case 3:
            console.log("Tuesday");
            break;
        case 4:
            console.log("Wednesday");
            break;
        case 5:
            console.log("Thursday");
            break;
        case 6:
            console.log("Friday");
            break;
        case 7:
            console.log("Saturday");
            break;

    }
}

//Q7

{
    let input = ["a", "ab", "abc"]
    let result = input.map(element => element.length)
    console.log(result);
}

//Q8

{
    function checkNumber(num)
    {
        if((num % 3 == 0 ) && (num % 5 == 0) )
        {
            console.log("Divisible by both");
        }
        else
            console.log("Not Divisible by both");
    }

    checkNumber(15)
}

//Q9

{
    let squar = (num) => {return num**2}
    console.log(squar(5));
}

//Q10

{
    var user =
    {
        name : "karim",
        age : 25,
    }
    function destructures (user)
    {
        var arr = Object.values(user)
        console.log(arr[0] + " is " + arr[1] + " years old");
    }
    destructures(user)
}

//Q11

{
    function sum(num1 , num2 , num3, num4, num5)
    {
        return num1 +  num2 + num3 + num4 + num5
    }

    console.log(sum(1,2,3,4,5));
}


//Q12
/*
Couldn`t Solve It
*/

//Q13

{
    let arr = [1,3,7,2,4]
    let largest = arr[1]
    for(let i = 0 ; i<arr.length ; i++)
    {
        if(arr[i]>largest)
            largest = arr[i]
    }
    console.log("Largest is " + largest);
}


//Q14

{
    var user =
    {
        name : "karim",
        age : 25,
    }

    function destructures (user)
    {
        var arr = Object.keys(user)
        console.log(arr);
    }
    destructures(user)
}


//Q15

{
    function splits (text)
    {
        return text.split(" ")
    }

    console.log(splits("The quick brown fox"));
}



//---------------------------------------------------------------Part-2---------------------------------------------------------------

//Q1
/*
1. What is the difference between forEach and for...of? When would you use each?
Answer:-
forEach: is an array method that executes a callback function for each element. It cannot be stopped with break or continue.
Ex:uses arrays and we want to execute a function on every element without breaking the loop.

for..of: is a loop that iterates over iterable objects (like arrays, strings, maps, and sets). It allows the use of break, continue, return.
Ex:you want more control over the loop (such as using break or continue).
*/

//Q2
/*
2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
Answer:-
Hoisting :Declarations of (variables and functions) are moved to the top of their scope before execution.
Ex:-
console.log(a); // runs but it gives undefined not error.
var a = 10;

TDZ :The period where let and const variables exist but cannot be accessed before initialization.
Ex:-
console.log(a); // don`t run it gives error. 
let a = 10;
*/

//Q3
/*
3.What are the main differences between == and ===?
Answer: (==) it compares 2 values and ignore their types.
	(===) it compares 2 values and their types must be the same.
*/

//Q4
/*
4.Explain how try-catch works and why it is important in async operations.
Answer:try-catch used to handle errors and not making the code crashed,
       when an error occurs in the try section instead of stopping the code it goes to catch section to do the code in it.
*/

//Q5
/*
5. What’s the difference between type conversion and coercion? Provide examples of each.
Answer:-
conversion: we convert from type to another manual.
Ex:
let x = Number("112") // it will be 112 as number not string.

coercion: the type converted by it own.
Ex:
console.log("5" + 2); // it makes 2 is string not number then gives -> "52"
*/
