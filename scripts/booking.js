/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded? 
// When do they need to be reset or updated?

let dayCost = 35;
let days =0;

let monday =    document.getElementById("monday");
let tuesday =   document.getElementById("tuesday");
let wednesday = document.getElementById("wednesday");
let thursday =  document.getElementById("thursday");
let friday =    document.getElementById("friday");

let full =    document.getElementById("full");
let half =    document.getElementById("half");

let cost =    document.getElementById("calculated-cost");
let clear =   document.getElementById("clear-button");



/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!


function selectDay(event) {
    let dayButton = event.currentTarget;
    let state = dayButton.classList.toggle("clicked");
    if (state) {
        days++;
    } else {
        days--;
    }
    calculate();
};

monday.onclick = selectDay;
tuesday.onclick = selectDay;
wednesday.onclick = selectDay;
thursday.onclick = selectDay;
friday.onclick = selectDay;



/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.

function clearAll() {
    monday.classList.remove("clicked");
    tuesday.classList.remove("clicked");
    wednesday.classList.remove("clicked");
    thursday.classList.remove("clicked");
    friday.classList.remove("clicked");
    days=0;
    calculate();
}
clear.onclick = clearAll;



/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.

function rateHalf() {
    dayCost = 20;
    full.classList.remove("clicked");
    half.classList.add("clicked");
    calculate();
}
half.onclick = rateHalf;



// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.

function rateFull() {
    dayCost = 35;
    full.classList.add("clicked");
    half.classList.remove("clicked");
    calculate();
}
full.onclick = rateFull;



/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function calculate() {
    cost.innerHTML = dayCost*days;
}