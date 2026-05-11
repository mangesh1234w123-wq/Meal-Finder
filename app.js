const searchMeal = async (e) => {
  e.preventDefault();

  // Select Elements
  const input = document.querySelector(".input");
  const title = document.querySelector(".title");
  const info = document.querySelector(".info");
  const img = document.querySelector(".img");
  const ingredientsOutput = document.querySelector(".ingredients");

  const showMealInfo = (meal) => {
    const { strMeal, strMealThumb, strInstructions } = meal;
    title.textContent = strMeal;
    img.style.backgroundImage = `url(${strMealThumb})`;
    info.textContent = strInstructions;

    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
      if (meal[`strIngredient${i}`]) {
        ingredients.push(
          `${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`
        );
      } else {
        break;
      }
    }

    const html = `
    <span>${ingredients
      .map((ing) => `<li class="ing">${ing}</li>`)
      .join("")}</span>
    `;

    ingredientsOutput.innerHTML = html;
  };

  const showAlert = () => {
    alert("Meal not found :(");
  };

  // Fetch Data
  const fetchMealData = async (val) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${val}`
    );

    const { meals } = await res.json();
    return meals;
  };

  // Get the user value
  const val = input.value.trim();

  if (val) {
    const meals = await fetchMealData(val);

    if (!meals) {
      showAlert();
      return;
    }

    meals.forEach(showMealInfo);
  } else {
    alert("Please try searching for meal :)");
  }
};

const form = document.querySelector("form");
form.addEventListener("submit", searchMeal);

const magnifier = document.querySelector(".magnifier");
magnifier.addEventListener("click", searchMeal);

// --- Categories and sample dishes ---
const categoriesList = document.querySelectorAll(".categories li");
const dishGrid = document.querySelector(".dish-grid");

const sampleDishes = {
  breakfast: ["Pancakes", "French Toast", "Omelette", "Breakfast Burrito"],
  lunch: ["Chicken Salad", "Grilled Cheese", "Spaghetti Bolognese", "Tuna Melt"],
  dinner: ["Steak", "Chicken Curry", "Salmon Teriyaki", "Beef Stroganoff"],
};

const fetchMealData = async (val) => {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${val}`
  );
  const { meals } = await res.json();
  return meals;
};

const renderDishCard = (meal) => {
  const card = document.createElement("div");
  card.className = "dish-card";

  const img = document.createElement("div");
  img.className = "dish-img";
  img.style.backgroundImage = `url(${meal.strMealThumb})`;

  const title = document.createElement("div");
  title.className = "dish-title";
  title.textContent = meal.strMeal;

  card.appendChild(img);
  card.appendChild(title);

  card.addEventListener("click", () => showMealInfo(meal));

  return card;
};

const showCategory = async (cat) => {
  dishGrid.innerHTML = "";

  const names = sampleDishes[cat] || [];
  for (const name of names) {
    try {
      const meals = await fetchMealData(name);
      if (meals && meals[0]) {
        const card = renderDishCard(meals[0]);
        dishGrid.appendChild(card);
      }
    } catch (err) {
      console.error(err);
    }
  }
};

categoriesList.forEach((li) => {
  li.addEventListener("click", (e) => {
    categoriesList.forEach((n) => n.classList.remove("active"));
    e.currentTarget.classList.add("active");
    const cat = e.currentTarget.dataset.cat;
    showCategory(cat);
  });
});

// Show breakfast by default
document.querySelector('.categories li[data-cat="breakfast"]').classList.add('active');
showCategory('breakfast');
