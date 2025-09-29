document.addEventListener("DOMContentLoaded", () => {
  const nutritionData = {
    chicken150: { P: 30, C: 0, F: 5 },
    chicken200: { P: 40, C: 0, F: 6 },
    chicken250: { P: 50, C: 0, F: 7 },
    rice150: { P: 4, C: 45, F: 1 },
    rice200: { P: 6, C: 60, F: 1 },
    rice250: { P: 7, C: 75, F: 2 },
    tacosNormal: { P: 20, C: 50, F: 15 },
    tacosLarge: { P: 25, C: 65, F: 20 },
    juiceBanana: { P: 2, C: 30, F: 0 },
    juiceAvocadoSmall: { P: 3, C: 20, F: 10 },
    juiceAvocadoLarge: { P: 5, C: 30, F: 15 },
    pizzaSmall: { P: 22, C: 60, F: 18 },
    pizzaMedium: { P: 30, C: 80, F: 25 },
    drinkCan: { P: 0, C: 35, F: 0 },
    drinkBottle: { P: 0, C: 60, F: 0 },
    paniniFromage: { P: 15, C: 45, F: 12 },
    paniniThon: { P: 18, C: 48, F: 14 },
    paniniMixte: { P: 22, C: 50, F: 15 }
  };

  const meals = document.querySelectorAll('.meal');
  const totalPriceEl = document.getElementById('totalPrice');
  const totalCaloriesEl = document.getElementById('totalCalories');

  function calculateTotals() {
    let grand = { price: 0, calories: 0, P: 0, C: 0, F: 0 };
    let items = [];

    meals.forEach(meal => {
      const priceEl = meal.querySelector('.price-display');
      const caloriesEl = meal.querySelector('.calories-display');
      const nutritionEl = meal.querySelector('.nutrition-display');

      let mealPrice = 0, mealCalories = 0, mealP = 0, mealC = 0, mealF = 0;

      const options = meal.querySelectorAll('.option');
      options.forEach(opt => {
        const cb = opt.querySelector('input[type="checkbox"]');
        const qtyInput = opt.querySelector('.quantity');
        const qty = Math.max(1, parseInt(qtyInput?.value || "1"));

        if (cb && cb.checked) {
          const price = parseFloat(cb.dataset.price) || 0;
          const calories = parseInt(cb.dataset.calories) || 0;
          const nut = nutritionData[cb.id] || { P: 0, C: 0, F: 0 };

          mealPrice += price * qty;
          mealCalories += calories * qty;
          mealP += nut.P * qty;
          mealC += nut.C * qty;
          mealF += nut.F * qty;

          items.push(`${cb.id} x${qty}`);
        }
      });

      priceEl.textContent = mealPrice ? `Price: ${mealPrice.toFixed(1)} DH` : "";
      caloriesEl.textContent = mealCalories ? `Calories: ${mealCalories} cal` : "";
      nutritionEl.innerHTML = mealP || mealC || mealF ? `
        <p>P: ${mealP} g</p>
        <p>C: ${mealC} g</p>
        <p>F: ${mealF} g</p>
      ` : "";

      grand.price += mealPrice;
      grand.calories += mealCalories;
      grand.P += mealP;
      grand.C += mealC;
      grand.F += mealF;
    });

    totalPriceEl.textContent = `Total Price: ${grand.price.toFixed(1)} DH`;
    totalCaloriesEl.textContent = `Total Calories: ${grand.calories} cal`;

    const totalNutritionEl = document.getElementById('totalNutrition');
    totalNutritionEl.innerHTML = `
      <div class="nutrient-pill protein"><strong>Protein</strong><span>${grand.P} g</span></div>
      <div class="nutrient-pill carbs"><strong>Carbs</strong><span>${grand.C} g</span></div>
      <div class="nutrient-pill fat"><strong>Fat</strong><span>${grand.F} g</span></div>
    `;

    // Update Formspree hidden inputs
    document.getElementById('formTotalPrice').value = grand.price.toFixed(1);
    document.getElementById('formTotalCalories').value = grand.calories;
    document.getElementById('formTotalProtein').value = grand.P;
    document.getElementById('formTotalCarbs').value = grand.C;
    document.getElementById('formTotalFat').value = grand.F;
    document.getElementById('orderItems').value = items.join(", ");
  }

  document.querySelectorAll('.option input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      const qty = cb.closest('.option').querySelector('.quantity');
      if (qty) { qty.disabled = !cb.checked; if (!cb.checked) qty.value = 1; }
      calculateTotals();
    });
  });

  document.querySelectorAll('.quantity').forEach(q => {
    q.addEventListener('input', () => {
      if (q.value === "" || parseInt(q.value) < 1) q.value = 1;
      calculateTotals();
    });
  });

  calculateTotals();
});