document.addEventListener('DOMContentLoaded', function() {
    const sidebar = document.querySelector('.nav-sidebar');
    const toggleBtn = document.getElementById('toggle-btn');
    const main = document.getElementById('main');
    const searchInput = document.getElementById('search-input');
    const categoriesLink = document.getElementById('categories');
    const areasLink = document.getElementById('areas');
    const ingredientsLink = document.getElementById('ingredients');
    const contactLink = document.getElementById('contact');

    toggleBtn.addEventListener('click', function() {
        sidebar.classList.toggle('active');
        main.classList.toggle('active');
    });

    if (categoriesLink) {
        categoriesLink.addEventListener('click', function(event) {
            event.preventDefault();
            fetchCategories();
        });
    }
    if (areasLink) {
        areasLink.addEventListener('click', function(event) {
            event.preventDefault();
            fetchAreas();
        });
    }
    if (ingredientsLink) {
        ingredientsLink.addEventListener('click', function(event) {
            event.preventDefault();
            fetchIngredients();
        });
    }
    if (contactLink) {
        contactLink.addEventListener('click', function(event) {
            event.preventDefault();
            displayContactForm();
        });
    }

    fetchMeals();
});

function fetchMeals() {
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=')
        .then(response => response.json())
        .then(data => displayMeals(data.meals))
        .catch(error => console.error('Error fetching meals:', error));
}

function fetchCategories() {
    fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
        .then(response => response.json())
        .then(data => displayCategories(data.categories))
        .catch(error => console.error('Error fetching categories:', error));
}

function fetchAreas() {
    fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')
        .then(response => response.json())
        .then(data => displayAreas(data.meals))
        .catch(error => console.error('Error fetching areas:', error));
}

function fetchIngredients() {
    fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
        .then(response => response.json())
        .then(data => displayIngredients(data.meals))
        .catch(error => console.error('Error fetching ingredients:', error));
}

function displayMeals(meals) {
    const mealsContainer = document.getElementById('meals');
    mealsContainer.innerHTML = '';

    if (meals) {
        meals.forEach(meal => {
            const mealCard = `
                <div class="col mb-3">
                    <div class="card">
                        <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                        <div class="overlay">
                            <div class="meal-name">${meal.strMeal}</div>
                        </div>
                    </div>
                </div>
            `;
            mealsContainer.innerHTML += mealCard;
        });
    } else {
        mealsContainer.innerHTML = '<p>No meals found.</p>';
    }
}

function displayCategories(categories) {
    const mealsContainer = document.getElementById('meals');
    mealsContainer.innerHTML = '';

    categories.forEach(category => {
        const categoryCard = `
            <div class="col mb-3">
                <div class="card">
                    <img src="${category.strCategoryThumb}" class="card-img-top" alt="${category.strCategory}">
                    <div class="overlay">
                        <div class="meal-name">${category.strCategory}</div>
                    </div>
                </div>
            </div>
        `;
        mealsContainer.innerHTML += categoryCard;
    });
}

function displayAreas(areas) {
    const mealsContainer = document.getElementById('meals');
    mealsContainer.innerHTML = '';

    areas.forEach(area => {
        const areaCard = `
            <div class="col mb-3">
                <div class="card text-center">
                    <div class="icon"><i class="fas fa-home-lg-alt fa-2x"></i></div>
                    <div class="meal-name">${area.strArea}</div>
                </div>
            </div>
        `;
        mealsContainer.innerHTML += areaCard;
    });
}

function displayIngredients(ingredients) {
    const mealsContainer = document.getElementById('meals');
    mealsContainer.innerHTML = '';

    ingredients.forEach(ingredient => {
        const ingredientCard = `
            <div class="col mb-3">
                <div class="card text-center">
                    <div class="icon"><i class="fas fa-drumstick-bite fa-2x"></i></div>
                    <div class="meal-name">${ingredient.strIngredient}</div>
                    <p>${ingredient.strDescription ? ingredient.strDescription.substring(0, 8) + '...' : ''}</p>
                </div>
            </div>
        `;
        mealsContainer.innerHTML += ingredientCard;
    });
}

function displayContactForm() {
    const mealsContainer = document.getElementById('meals');
    mealsContainer.innerHTML = '';
    document.getElementById('contact-form').style.display = 'block';
}