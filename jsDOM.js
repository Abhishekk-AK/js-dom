//window object
console.log(window);
console.log(document);

window.console.log(document.body);

//dom
//id
window.console.log(document.getElementById('navContent'));

//class
console.log(document.getElementsByClassName('nav-link'));
console.log(document.getElementsByClassName('nav-link')[0]);

//tag
console.log(document.getElementsByTagName('p'));

//select any elment and then to access it in console
// let element = $0;
// console.log(element);

//querySelector ->select only Ist element
console.log(document.querySelector('#navContent')); //id 
console.log(document.querySelector('.btn')); //class
console.log(document.querySelector('li')); //tag

//querySelectorAll ->select all elements
console.log(document.querySelectorAll('#navContent')); //id
console.log(document.querySelectorAll('.btn')); //class
console.log(document.querySelectorAll('li')); //tag


//update existing content
//innerHTML ->includes content
console.log(document.querySelector('h1').innerHTML);

//outerHTML ->includes tags also
console.log(document.querySelector('h1').outerHTML);

//textContent
console.log(document.querySelector('h1').textContent); //print hidden element

//innerText
console.log(document.querySelector('h1').innerText); //not print hidden element



//adding new Element/Content
let newElement = document.createElement('p');
console.log(newElement);
newElement.innerHTML = 'This is para added by innerHTML.';
console.log(newElement.innerHTML);


//insert a Child/ content inside a Parent element
let parent = document.querySelector('.parentDiv');
parent.appendChild(newElement);
console.log(parent.innerHTML);


//inser adjacentHTML
parent.insertAdjacentHTML('beforebegin', '<h3>Before Begin</h3>');
parent.insertAdjacentHTML('afterBegin', 'After Begin <br>');
parent.insertAdjacentHTML('beforeend', '<b>Before end.</b>');
parent.insertAdjacentHTML('afterend', '<p><strong>After end.</strong></p>');


//removeChild
let parentOfRemove = document.querySelector('.head');
console.log(parentOfRemove);
let childElement = document.querySelector('.badge');
console.log(childElement);
parentOfRemove.removeChild(childElement);






//Changing Style/CSS

//style ->single property
let header = document.querySelector('.headerGroup');
header.style.backgroundColor = 'red';

//cssText ->multiple properties
parent.style.cssText = 'color:blue; background:yellow; font-size:25px; padding:10px; margin:20px';

