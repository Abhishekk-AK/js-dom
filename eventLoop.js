// //adding 100 para
// let t1 = performance.now();
// for(let i=1; i<=100; i++) {
//     let newElement = document.createElement('p');
//     newElement.textContent = 'This is para ' + i;

//     document.body.appendChild(newElement);
// }

// let t2 = performance.now();
// console.log(t2-t1 + 'ms');


// //optimizing the content
// let t3 = performance.now();
// let myDiv = document.createElement('div');

// for(let i=1; i<=100; i++) {
//     let newElement = document.createElement('p');
//     newElement.textContent = 'This is para no. ' + i;

//     myDiv.appendChild(newElement);
// }

// document.body.appendChild(myDiv);

// let t4 = performance.now();
// console.log(t4-t3 + 'ms');


// //more optimized
// //document fragment

// let t5 = performance.now();
// let fragment = document.createDocumentFragment();


// for(let i=1; i<=100; i++) {
//     let newElement = document.createElement('p');
//     newElement.textContent = 'This is doc para ' + i;
//     fragment.appendChild(newElement);
// }

// document.body.appendChild(fragment);
// let t6 = performance.now();

// console.log(t6-t5 + 'ms');



//JS -> single-threading language


//sync-code ->occurs at the same time ->line by line
//callstack



//event-loop

//async-code  
// callstack ->async code handover to browser
// browser ->send to que on action, time wait, instructions
// callstack queue ->looks if callstack is empty then send to callstack
// callstack



//setTimeout -> minimum wait(time in ms) before execution ->(reason for minimum)wait for callstack
//this will run code at later point of time

console.log(setTimeout(
    function() {
        console.log('Hello Coders');
    }
    , 1000
    //0 ->whenever to try to defer something untill the stack is clear
));

