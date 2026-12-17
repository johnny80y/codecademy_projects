let button = document.getElementById('secret-button');
let secretElement = document.getElementById('secret');
let nuggetsElement = document.getElementById('nuggies');



button.addEventListener('click', function() {
	secretElement.hidden = !secretElement.hidden;
	nuggetsElement.hidden = !nuggetsElement.hidden;
});
