document.addEventListener("DOMContentLoaded", () => {
    const calculateButton = document.querySelector(".calculate");
    const resetButton = document.querySelector(".reset");
    const ageInput = document.getElementById("age");
    const weightInput = document.getElementById("weight");
    const heightInput = document.getElementById("height");
    const bmiValue = document.getElementById("bmi-value");
    const bmiCategory = document.getElementById("bmi-category");
  
    calculateButton.addEventListener("click", () => {
      const weight = parseFloat(weightInput.value);
      const height = parseFloat(heightInput.value);
  
      if (weight > 0 && height > 0) {
        const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
        bmiValue.textContent = bmi;
  
        const category =
          bmi < 18.5 ? "underweight" :
          bmi <= 24.9 ? "normal weight" :
          bmi <= 29.9 ? "overweight" :
          "obese";
        
        bmiCategory.textContent = `This means you are categorized as ${category}.`;
      } else {
        bmiValue.textContent = "";
        bmiCategory.textContent = "Please enter valid  age, weight and height.";
      }
    });
  
    resetButton.addEventListener("click", () => {
      ageInput.value = "";
      weightInput.value = "";
      heightInput.value = "";
      bmiValue.textContent = "";
      bmiCategory.textContent = "";
    });
  });
  