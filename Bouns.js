/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function(init) {
    var obj = {
        value : init ,
        temp : init ,
        increment : function (){obj.temp+=1;return obj.temp},
        decrement : function (){obj.temp-=1;return obj.temp},
        reset : function (){obj.temp=obj.value;return obj.temp},
    }
    return obj
};


const counter = createCounter(5)
console.log(counter.increment()); // 6
console.log(counter.reset()); // 5
console.log(counter.decrement()); // 4
