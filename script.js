var allMeals = [];    
var shown = 0;        

function connect() {
    var text = document.getElementById("mealBox").value;
    var howMany = Number(document.getElementById("howMany").value);
    var message = document.getElementById("message");

    document.getElementById("showArea").innerHTML = "";
    window.scrollTo(0, 0);
    message.textContent = "";
    allMeals = [];
    shown = 0;

    if (text == "" || howMany < 1) {
        message.textContent = "Type a meal name and how many results you want.";
        return;
    }

    var url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + text;

    fetch(url)
    .then(res => res.json())
    .then(data => {
        if (data.meals == null) {
            message.textContent = "No meal found";
            return;
        }

        allMeals = data.meals;

        var count = howMany;
        if (count > allMeals.length) {
            count = allMeals.length;
        }

        showMeals(0, count);
        shown = count;
        message.textContent = "Showing " + shown + " of " + allMeals.length;
    });
}

function showAll() {
    var message = document.getElementById("message");

    if (allMeals.length == 0) {
        message.textContent = "Search first";
        return;
    }

    showMeals(shown, allMeals.length);
    shown = allMeals.length;
    message.textContent = "Showing all " + shown;
}

function showMeals(from, to) {
    var area = document.getElementById("showArea");

    for (var i = from; i < to; i++) {
        var meal = allMeals[i];

        var newDiv = document.createElement("div");
        newDiv.classList.add("card");
        newDiv.innerHTML = `
            <img src="${meal.strMealThumb}">
            <p>Meal ID: ${meal.idMeal}</p>
            <h3>Meal Name: ${meal.strMeal}</h3>
            <h4>Title: ${meal.strCategory} - ${meal.strArea}</h4>
            <p class="instructions">Cooking Instruction: ${meal.strInstructions}</p>
        `;
        area.appendChild(newDiv);
    }
}

