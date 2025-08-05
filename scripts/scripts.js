// Got the javascript code from: https://www.w3schools.com/howto/howto_js_slideshow.asp
var slideIndex = 1; // Initialises the starting slide index to 1 (first slide) 

showSlides(slideIndex); // Calls the showSlides function to display the first slide when the page loads

function plusSlides(n) {
  showSlides(slideIndex += n); // Updates slideIndex by adding n (can be +1 or -1), then calls showSlides to display the next or previous slide
}

function showSlides(n) {
  var i; // Declares a variable for loop iteration
  var slides = document.getElementsByClassName("mySlides"); // Selects all elements with the class "mySlides" (the slides)

  if (n > slides.length) {slideIndex = 1}  // If n exceeds the number of slides, resets slideIndex to 1 (loops back to the first slide)
  if (n < 1) {slideIndex = slides.length}  // If n is less than 1, sets slideIndex to the last slide (loops back to the last slide)

  for (i = 0; i < slides.length; i++) {  // Loops through all slides
    slides[i].style.display = "none";  // Hides each slide by setting its display property to "none"
  }
  
  slides[slideIndex-1].style.display = "block";  // Displays the current slide by setting its display property to "block". slideIndex-1 is used because arrays are 0-indexed.
}

// code taken from w3schools and adapted and commented 
// https://www.w3schools.com/howto/tryit.asp?filename=tryhow_js_topnav 
// when the icon is clicked change the name of the class to ".responsive so the CSS can run the addition style and then back again 
  function navFunction() {
    //set x as document.getElementById("navbar") so you dont have to write it over and over
    var x = document.getElementById("resNav"); 
    //if statement to check if it is navbar or navbar.responsive
    if (x.className === "navbar") {
      x.className += "_responsive";
    } else { //if it already says responsive (i.e. if the drop down is open) then change it back to only nav bar to close the drop down
      x.className = "navbar";
    }
  }

// Opens the timeline image in full size on a new browser tab
function openTimelineImage() {
  window.open("../media/Interactive Media Timeline.png", "_blank");
}
