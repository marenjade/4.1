
const myDiv = document.querySelector("#myDiv");

// put an h1 inside
// create a new element

const heading = document.createElement('h1');
heading.innerHTML = "Good morning! Click me...";
heading.style.cursor = 'pointer';
heading.addEventListener('click', handleHeadingClick);
myDiv.appendChild(heading);
function handleHeadingClick() {
    console.log('Heading has been clicked');
    document.body.style.backgroundColor = 'lightblue';
}
