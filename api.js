// features of async code
// clean and concise
// better error handling
// easier debugging


//promise -> for parallel execution in background (async code)
//2 cases ->fulfill, fail/suspend ->resolve,reject ->then,catch

let myPromise = new Promise(function(resolve,reject) {
    // console.log('I am a promise.');
    // resolve(1800);

    setTimeout(function() {
//        console.log('I am a promise.');
    }, 1000);

    resolve(343);  //fulfilled

    // reject(new Error('got an error') //rejected
    // );

    //if not both condition then ->pending
});


// let myPromise1 = new Promise(function(resolve,reject) {
//     // console.log('I am a promise.');
//     // resolve(1800);

//     setTimeout(function() {
//         console.log('I am a promise1.');
//     }, 4000);

//     resolve(343);  //fulfilled

//     // reject(new Error('got an error') //rejected
//     // );

// });


// let myPromise2 = new Promise(function(resolve,reject) {

//     setTimeout(function() {
//         console.log('I am a promise2.');
//     }, 3000);

//     resolve(343);  //fulfilled

//     // reject(new Error('got an error') //rejected
//     // );

// });



// let myPromise3 = new Promise(function(resolve,reject) {
//     // console.log('I am a promise.');
//     // resolve(1800);

//     setTimeout(function() {
//         console.log('I am a promise3.');
//     }, 10000);

//     resolve(343);  //fulfilled

//     reject(new Error('got an error') //rejected
//     );

// });

// myPromise3.then((value) => console.log(value), (error) => console.log(error));

//myPromise3.catch((error) => console.log(error));




//promise chain

let myPromise4 = new Promise(function(resolve,reject) {
    // console.log('I am a promise.');
    // resolve(1800);

    setTimeout(function() {
        console.log('timeOut4 started');
    }, 1000);

    resolve(348);  //fulfilled

});


let output = myPromise4.then(() => {

    let myPromise5 = new Promise(function(resolve, reject) {
        setTimeout(() => {
            console.log('timeOut5 started');
        },1000)
        resolve('promise5 resolved');
    })
    return myPromise5;

});

output.then((value) => console.log(value), (error) => console.log(error));

console.log('First');



//async function -> returns promise
async function fun1() {
    return 8;
}

//console.log(fun1);
console.log(fun1());  //Promise<fulfilled>:8

async function city() {
    
    let del = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('Delhi');
        },5000);
    })

    let mum = new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve('Mumbai');
        },7000);
    })

    // promises are running parallely
    // return [del, mum];

    let de = await del;
    let mu = await mum;

    return[de, mu];
};

//console.log(city());


//fetch() returns Promise

//get data from API
let get = fetch('https://jsonplaceholder.typicode.com/posts/1');

async function getUtility() {
    let content = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    // let output = await content.text();
    let output = await content.json();
    console.log(output);
}
getUtility();





//post data to api

//method 1

// let options = {
//     method: 'POST',
//   body: JSON.stringify({
//     title: 'foo',
//     body: 'bar',
//     userId: 1,
//   }),
//   headers: {
//     'Content-type': 'application/json; charset=UTF-8',
//   },
// }


// let post = fetch('https://jsonplaceholder.typicode.com/posts', options);


//method 2

// fetch('https://jsonplaceholder.typicode.com/posts', {
//   method: 'POST',
//   body: JSON.stringify({
//     title: 'foo',
//     body: 'bar',
//     userId: 1,
//   }),
//   headers: {
//     'Content-type': 'application/json; charset=UTF-8',
//   },
// })
//   .then((response) => response.json())
//   .then((json) => console.log(json));


async function helper() {

    let options = {
        method: 'POST',
        body: JSON.stringify({
        title: 'foo',
        body: 'bar',
        userId: 1,
    }),

    headers: {
        'Content-type': 'application/json; charset=UTF-8',
    },
    }


    let content = await fetch('https://jsonplaceholder.typicode.com/posts', options);
    let response = content.json();

    return response;
} 


async function postUtility() {
    let ans = await helper();
    console.log(ans);
}
postUtility();


async function postUtility1() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: 'foo',
      body: 'bar',
      userId: 1,
    }),
  });

  const data = await response.json();
  console.log(data);
}

postUtility1();



//classes and export modules in JS






