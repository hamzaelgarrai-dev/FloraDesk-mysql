
const LOW_STOCK = 5;




// showing weather stats 

export const showWeather =(data)=>{

    const current = data.current;

    document.querySelector("#weather-temp").textContent = `${Math.round(current.temperature)}°C`;
    document.querySelector("#weather-summary").textContent = current.summary;
    document.querySelector("#weather-wind").textContent = `${current.wind.speed} km/h wind`;
    document.querySelector("#weather-rain").textContent = `${current.precipitation.total} mm rain`;

    document.querySelector("#weather-note").textContent =
    current.precipitation.total === 0
      ? "Good conditions for watering"
      : "Rain now, you can skip watering";

}


// showing weather error

export const showWeatherError = (message)=>{
    const weatherErrorMessage = document.querySelector("#weather-error-message")
    weatherErrorMessage.textContent = message;
    weatherErrorMessage.classList.remove("hidden");

}

// hiding weather error
export const hideWeatherError = () => {
  document.querySelector("#weather-error-message").classList.add("hidden");
};


// showing the selected city
export const showCity = (name) => {
  document.querySelector("#weather-city").textContent = name;
};

// loading weather state 
export const showLoadingState = () => {
  document.querySelector("#weather-content").classList.add("hidden");   
  document.querySelector("#weather-loader").classList.remove("hidden"); 
};

export const hideLoadingState = () => {
  document.querySelector("#weather-loader").classList.add("hidden");
  document.querySelector("#weather-content").classList.remove("hidden");
};


//STATS
export const showStats =(plants)=>{

    const totalRefrence = new Set(plants.map(plant =>plant.category)).size;
    const totalPlants = plants.length;
    const totalUnits = plants.reduce((sum , plant)=> sum + plant.quantity, 0)
    const incomeValue = plants.reduce((sum , plant) => sum + plant.quantity * plant.price , 0)

    document.querySelector("#totalPlants").textContent = totalPlants.toLocaleString()
    document.querySelector("#plantReference").textContent = totalRefrence.toLocaleString();
    document.querySelector("#totalUnits").textContent = totalUnits.toLocaleString();
    document.querySelector("#incomeValue").textContent = `${incomeValue.toLocaleString()}`;

}



//RENDRING PLANTS
export const showPlants =(plants)=>{
    
    const plantsContainer = document.querySelector("#plants");

    if(plants.length == 0){
        plantsContainer.innerHTML = "<p>No Plants Data</p>"
        return;
    }

    // plants.forEach(plant => {
        
    // });
    plantsContainer.innerHTML = plants.map((plant) =>{
        const low = plant.quantity <= LOW_STOCK;

        return `<article
              class="grid gap-3 rounded-2xl border border-line bg-bg p-2"
            >
              <img
                src="${plant.image}"
                alt="${plant.name}"
                class="block aspect-[2.1] w-full rounded-lg object-cover"
              />
              <div class="grid gap-1 px-2">
                <div
                  class="flex items-center justify-between text-[15px] font-medium"
                >
                  ${plant.name}

                </div>
                <div class="text-[13px] text-tx3">Indoor plant</div>
                <div
                  class="mt-2 flex items-center justify-between font-medium text-bad"
                >
                <span class="flex items-center gap-2 text-sm ${low ? "font-medium text-[#e0805e]" : "text-[#aaa398]"}">
                    <span class="size-2 rounded-full ${low ? "bg-[#e0805e]" : "bg-[#8a847a]"}"></span>
                    ${plant.quantity} units${low ? ", critical" : ""}
                    </span><b
                    class="bg-tag py-0.5 pl-4 pr-2 font-medium text-tx [clip-path:polygon(8px_0,100%_0,100%_100%,8px_100%,0_50%)]"
                    >${plant.price}DH</b
                  >
                </div>
              </div>
              <div class="grid grid-rows-2 gap-2">
                <button type="button" data-action="edit" data-id="${plant.id}" class="ghost">
                    Edit
                </button>
                <button type="button" data-action="delete" data-id="${plant.id}" class="ghost">
                    Delete
                </button>
            </div>
            </article>`;
    }).join("")


    
}



// showing plants error

export const showPlantsError =(message)=>{

    const plantErrorMessage = document.querySelector("#plant-error-message");
    plantErrorMessage.textContent = message;
    plantErrorMessage.classList.remove("hidden")

}


// hiding plants error
export const hidePlantsError = () => {
  document.querySelector("#plant-error-message").classList.add("hidden");
};

// fill the categoryOptions

export const fillCategoryOptions = (plants , selected) =>{
  const select = document.querySelector("#categorySelect");

  const categories = [...new Set(plants.map((p) => p.category))]

  select.innerHTML =
    `<option value="All">All categories</option>` +
    categories.map((c) => `<option value="${c}">${c}</option>`).join("");

  select.value = selected;

}

// showing stock alert panel

export const showStockAlert =(plants)=>{

    const lowPlants = plants.filter(plant=>plant.quantity <= LOW_STOCK).sort((a,b)=> a.quantity - b.quantity);

    const text = document.querySelector("#alert-text");
    const list = document.querySelector("#alert-list");

    if(lowPlants.length === 0){
        text.textContent = "All plants are well stocked"
        list.innerHTML = ""
        return;
    }

    text.textContent = `${lowPlants.length} plant${lowPlants.length > 1 ? "s are" : " is"} running low`;


     list.innerHTML = lowPlants.map((plant) => `
      <div class="grid grid-cols-[48px_1fr] items-center gap-3">
        <img src="${plant.image}" alt="${plant.name}" class="size-12 rounded-lg object-cover" />
        <div>
          <b class="block font-medium">${plant.name}</b>
          <small class="text-[13px] text-tx2">
            ${plant.quantity === 0 ? "Out of stock" : `${plant.quantity} units remaining`}
          </small>
        </div>
      </div>`
    ).join("");
}


// showing form error

export const showFormError = (message) => {
  const box = document.querySelector("#form-error");
  box.textContent = message;
  box.classList.remove("hidden");
};

// hiding form error
export const hideFormError = () => {
  document.querySelector("#form-error").classList.add("hidden");
};

// Show one message under each invalid input
export const showFieldErrors = (errors) => {
  for (const [field, message] of Object.entries(errors)) {
    const text = document.querySelector(`[data-error="${field}"]`);
    text.textContent = message;
    text.classList.remove("hidden");

    document.querySelector(`#plant-form [name="${field}"]`).setAttribute("aria-invalid", "true");
  }
};

// Clear every field error (when opening the form or submitting again)
export const clearFieldErrors = () => {
  document.querySelectorAll("[data-error]").forEach((text) => {
    text.textContent = "";
    text.classList.add("hidden");
  });
  document.querySelectorAll("#plant-form [aria-invalid]").forEach((input) => {
    input.removeAttribute("aria-invalid");
  });
};

// Clear one field's error (when the user types in that field)
export const clearFieldError = (field) => {
  const text = document.querySelector(`[data-error="${field}"]`);
  if (!text) return; 
  text.textContent = "";
  text.classList.add("hidden");
  document.querySelector(`#plant-form [name="${field}"]`).removeAttribute("aria-invalid");
};


// Put a plant values into the form fields for editing

export const fillPlantForm = (plant) => {
  const form = document.querySelector("#plant-form");

  for (const field of ["name", "scientificName", "category", "exposition", "watering", "quantity", "price", "image"]) {
    form.elements[field].value = plant[field];
  }
};

// Change the title and the button text of the form
export const setFormMode = (mode) => {
  document.querySelector("#form-title").textContent = mode === "edit" ? "Edit plant" : "Add plant";
  document.querySelector("#form-submit").textContent = mode === "edit" ? "Save changes" : "Save plant";
};

// showing  pagination 

export const showPagination = (page, totalPages) => {
  document.querySelector("#page-info").textContent = `${page} / ${totalPages} `;
  document.querySelector("#prev-page").disabled = page <= 1;
  document.querySelector("#next-page").disabled = page >= totalPages;
  document.querySelector("#pagination").classList.toggle("hidden", totalPages <= 1);
};