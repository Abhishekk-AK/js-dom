// monitorEvents(document);


element = document.querySelector('p');
console.log(element);

element.addEventListener('click', function() {
    element.style.background = 'red';
    console.log('Clicked Para First.')
});

// document.addEventListener('click', function(e) {
//     console.log(e);
// });


//preventDefault
firstLink = document.querySelector('.blocked');
firstLink.addEventListener('click', function(r) {
    r.preventDefault();
});
console.log(firstLink);

let links = document.querySelectorAll('a');
console.log(links);
links[1].addEventListener('click', function(g) {
    g.preventDefault();
    console.log('k');
});


//to see targeted event status
let myDiv = document.createElement('div');

function paraStatus(event) {
    console.log('Para ' + event.target.textContent);
};
myDiv.addEventListener('click', paraStatus);

    
for(let i=1; i<=100; i++) {
    let newElement = document.createElement('p');
    newElement.textContent = 'This is para ' + i;

    myDiv.appendChild(newElement);
}

// newElement.addEventListener('click',paraStatus);

document.body.appendChild(myDiv);



// let myDiv1 = document.createElement('div');

// function paraStatus(event) {
//     console.log('Para no. ' + event.target.textContent);
// };
// myDiv1.addEventListener('click', paraStatus);


// let newElement1;

// for(let i=1; i<=100; i++) {
//     newElement1 = document.createElement('p');
//     newElement1.textContent = 'This is para no. ' + i;

//     myDiv1.appendChild(newElement1);
// }

// document.body.appendChild(myDiv1);

// newElement1.addEventListener('click', paraStatus);





//to get the change on only clicked element section

//nodeName -->accessed by capital letters (SPAN, PARA, BUTTON etc.)

let elementNode = document.querySelector('#special');

elementNode.addEventListener('click', function(event) {
    if(event.target.nodeName === 'SPAN') {
        console.log('Clicked on span' + event.target.textContent);
    }
});

