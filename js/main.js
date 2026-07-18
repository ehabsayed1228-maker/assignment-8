// 1. مصفوفة البيانات (Meals Array) بروابط الصور المستقرة
const meals = [
  {
    name: "Chicken Stir-Fry",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200&auto=format&fit=crop&q=80",
    rating: "4.5",
    reviews: "(324 reviews)",
    prepTime: "15 min",
    cookTime: "40 min", // إجمالي الوقت هنا 55 دقيقة (سيظهر التنبيه)
    servings: "23",
    difficulty: "Easy",
    country: "Asian",
    description: "Quick and healthy stir-fry with colorful vegetables",
    ingredients: [
      "Chicken breast",
      "Broccoli",
      "Soy sauce",
      "Garlic",
      "Ginger",
      "Bell peppers",
    ],
    instructions: [
      "Cut the chicken into bite-sized pieces.",
      "Stir-fry vegetables until tender-crisp.",
      "Mix everything with soy sauce.",
      "Serve hot with rice.",
    ],
    nutrition: {
      calories: "350 kcal",
      protein: "28g",
      carbs: "18g",
      fat: "12g",
    },
    chef: {
      name: "Chef Lin Zhaomin",
      experience: "12 Years",
      specialty: "Asian & Wok Dishes",
    },
  },
  {
    name: "Beef Tacos",
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=1200&auto=format&fit=crop&q=80",
    rating: "4.8",
    reviews: "(150 reviews)",
    prepTime: "10 min",
    cookTime: "20 min", // إجمالي الوقت هنا 30 دقيقة (لن يظهر التنبيه)
    servings: "4",
    difficulty: "Medium",
    country: "Mexican",
    description: "Authentic Mexican tacos with seasoned ground beef",
    ingredients: [
      "Ground beef",
      "Taco shells",
      "Shredded cheese",
      "Lettuce",
      "Tomatoes",
      "Salsa",
    ],
    instructions: [
      "Brown the beef in a skillet.",
      "Add taco seasoning and water.",
      "Simmer until thickened.",
      "Assemble tacos with toppings.",
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "24g",
      carbs: "22g",
      fat: "18g",
    },
    chef: {
      name: "Chef Alejandro",
      experience: "8 Years",
      specialty: "Latin American Cuisine",
    },
  },
];

// 2. الدالة الأساسية لتوليد الوجبة وعرض البيانات والصور ديناميكياً
function displayRandomMeal() {
  const randomIndex = Math.floor(Math.random() * meals.length);
  const currentMeal = meals[randomIndex];

  // تحديث الصورة ديناميكياً بناءً على الوجبة المختارة
  document.querySelector(".hero img").src = currentMeal.image;

  // ربط تفاصيل الوجبة الأساسية بالـ DOM
  document.getElementById("name").innerHTML = currentMeal.name;
  document.getElementById("rating").innerHTML = currentMeal.rating;
  document.getElementById("reviews").innerHTML = currentMeal.reviews;
  document.getElementById("prepTime").innerHTML = currentMeal.prepTime;
  document.getElementById("cookTime").innerHTML = currentMeal.cookTime;
  document.getElementById("servings").innerHTML = currentMeal.servings;
  document.getElementById("difficulty").innerHTML = currentMeal.difficulty;
  document.getElementById("country").innerHTML = currentMeal.country;
  document.getElementById("description").innerHTML = currentMeal.description;

  // 🛠️ منطق فحص وقت التحضير والطهي المجموع
  const totalTime =
    parseInt(currentMeal.prepTime) + parseInt(currentMeal.cookTime);
  const warningElement = document.getElementById("timeWarning");

  if (totalTime > 40) {
    warningElement.classList.remove("d-none");
    warningElement.classList.add("d-flex"); // d-flex لضبط محاذاة الأيقونة مع النص
  } else {
    warningElement.classList.add("d-none");
    warningElement.classList.remove("d-flex");
  }

  // حقن عناصر المكونات (Ingredients)
  const ingredientsList = document.getElementById("ingredients");
  ingredientsList.innerHTML = "";
  currentMeal.ingredients.forEach((item) => {
    ingredientsList.innerHTML += `<li>${item}</li>`;
  });

  // حقن عناصر طريقة التحضير (Instructions)
  const instructionsList = document.getElementById("instructions");
  instructionsList.innerHTML = "";
  currentMeal.instructions.forEach((step) => {
    instructionsList.innerHTML += `<li>${step}</li>`;
  });

  // ربط عناصر المعلومات الغذائية (Nutrition)
  document.getElementById("calories").innerHTML =
    `Calories: ${currentMeal.nutrition.calories}`;
  document.getElementById("protein").innerHTML =
    `Protein: ${currentMeal.nutrition.protein}`;
  document.getElementById("carbs").innerHTML =
    `Carbs: ${currentMeal.nutrition.carbs}`;
  document.getElementById("fat").innerHTML =
    `Fat: ${currentMeal.nutrition.fat}`;

  // ربط تفاصيل الطاهي (Chef)
  document.getElementById("chef-name").innerHTML =
    `Name: ${currentMeal.chef.name}`;
  document.getElementById("experience").innerHTML =
    `Experience: ${currentMeal.chef.experience}`;
  document.getElementById("specialty").innerHTML =
    `Specialty: ${currentMeal.chef.specialty}`;
}

// تشغيل الدالة تلقائياً عند تحميل الصفحة لأول مرة
document.addEventListener("DOMContentLoaded", displayRandomMeal);

// ربط الزر "another diner" لتوليد وجبة جديدة
document.getElementById("diner").addEventListener("click", displayRandomMeal);
