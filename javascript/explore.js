// For the tour slides, we create an array of objects (areas), with its attributes
// we do this creating an array of objects

// Four objects as there is four areas to look at in the gym



/****************************************************************************************
 * 
 * 	DONT FORGET TO ADD APROPRIATE ALT TEXT FOR EACH IMAGES AND APPROPRIATE DESCRIPTION
 * 
 * 
 * 
 * *************************************************************************************/
const stops = [

	{
		name: "Entrance",
		image: "../images/Entrance.avif",
		alt : " Entrance to Kinetic Gym  ",
		text: " Welcome to Kinetic, our fitness proposal."
	},

	{
		name: "Weights",
		image: "../images/Weight_Area.avif",
		alt : " Area featuring strength equipment ",
		text: " Build your strength in our fully equipped weight area, from beginners to experienced lifters. "
	},

	{
		name: "Cardio",
		image: "../images/Cardio_Area.avif",
		alt : " Open cardio area with treadmills and stationary bikes",
		text: " Improve your endurance and increase your stamina in our dedicated cardio area. Work at your own pace and your own rhythm."
	},

	{
		name: "Swimming Pool",
		image: "../images/Swimming_Pool.avif",
		alt : " Olympic swimming pool with dedicated swimming lanes. ",
		text: " Enjoy our swimming pool and refresh your body before hitting our spa."
	},

	{
		name: "Spa",
		image: "../images/Spa_Area.jpg",
		alt : " Entrance to our spa area ",
		text: " Relax and discover our spa area, with sauna, steam room and enjoy a well deserved recovery time."
	},
];

// shortens writing document.getElementById with different parameters.

function getThis(id){
	return document.getElementById(id);
}

let current = 0;

const tourImage = getThis("tourImage");
const tourTitle = getThis("tourTitle");
const tourText = getThis("tourText");
const tourCounter = getThis("tourCounter");
const prevButton = getThis("prevButton");
const nextButton = getThis("nextButton");
const tourList = getThis("tourList");

function showStop(index){
	current = index;
	tourImage.src = stops[current].image;
	tourImage.alt = stops[current].alt;
	tourTitle.textContent = stops[current].name;
	tourText.textContent = stops[current].text;
	tourCounter.textContent = "Stop " + (current + 1) + " of " + stops.length;

	// Disable the previous or next button with a boolean value if its at the beginning or end of the array
	prevButton.disabled = (current === 0);
	nextButton.disabled = (current === stops.length - 1);
}

// when click run the function.
nextButton.addEventListener("click", function () {
	if (current < stops.length - 1) {
		showStop(current + 1);
	}
});

prevButton.addEventListener("click", function () {
	if (current > 0) {
		showStop(current - 1);
  	}
});

// This will jump to a selected area 
for (let i = 0; i < stops.length; i++) {
	const item = document.createElement("li");
	const button = document.createElement("button");
	button.type = "button";
	button.className = "tour-link";
	button.textContent = stops[i].name;

	button.addEventListener("click", function () {
		showStop(i);
	});
	
	item.appendChild(button);
	tourList.appendChild(item);
}

// Show the first stop when the page loads and runs the function showStop
showStop(0);