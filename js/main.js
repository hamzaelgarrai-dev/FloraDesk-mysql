import { getPlantsData , createPlant, deletePlant, updatePlant, filterPlants} from "./api/plantsApi.js";
import {  showPlants, showPlantsError, showStats, showStockAlert, showWeather, showWeatherError, showFormError, hideFormError , showFieldErrors , clearFieldErrors, clearFieldError, fillPlantForm, setFormMode, hideWeatherError, hidePlantsError, fillCategoryOptions, showCity, showPagination, showLoadingState, hideLoadingState} from "./ui/ui.js";
import { state } from "./state.js";
import { findPlace, getWeatherData } from "./api/weatherApi.js";
import { validatePlant , plantNameExists  } from "./utils/validation.js";
import { saveCity , getSavedCity} from "./utils/storage.js";




const cityForm = document.querySelector("#city-form");
const cityInput = document.querySelector("#city-input");
const citySubmit = document.querySelector("#city-submit");


// loading weather function
const loadWeather = async (placeId , name)=>{
  showLoadingState();
  try {

    const weather = await getWeatherData(placeId);

    state.weather = weather;
    state.city = placeId;
    state.cityName = name;
    hideWeatherError();
    showCity(name);
    showWeather(weather);
    saveCity(placeId , name);
    
  } catch (error) {
    console.error(error);
    showWeatherError(error.message);
  }finally {
    hideLoadingState();
  }
}


// changing the weater by city
cityForm.addEventListener("submit" , async (e)=>{
  e.preventDefault();
  const text = cityInput.value.trim();
  if(!text){
    return
  }

  citySubmit.disabled = true;
  citySubmit.textContent = "searching ...";
  showLoadingState();
  try {


    const place = await findPlace(text);
    await loadWeather(place.place_id ,`${place.name}, ${place.country}` )
    cityInput.value = "";
    
  } catch (error) {
    console.error(error);
    showWeatherError(error.message);
  }finally {
    citySubmit.disabled = false;
    citySubmit.textContent = "Search";
    hideLoadingState();
  }
})


const dialog = document.querySelector("#plant-dialog");
const form = document.querySelector("#plant-form");
const plantsContainer = document.querySelector("#plants")



// opening dialog event
document.querySelectorAll("[data-open-form]").forEach((button) => {
  button.addEventListener("click", () => {
    hideFormError();
    clearFieldErrors();
    dialog.showModal();
  });
});

// closing dialog event
document.querySelector("#plant-cancel").addEventListener("click", () => dialog.close());

dialog.addEventListener("close", () => {
  form.reset();
  clearFieldErrors();
  hideFormError();
  state.editingId = null;
  setFormMode("add");
});

// clear a field's error as soon as the user edits that field
form.addEventListener("input", (e) => clearFieldError(e.target.name));




//creating and editing form event
form.addEventListener("submit" , async (e)=>{
    e.preventDefault();

  const data = Object.fromEntries(
    [...new FormData(form)].map(([key, value]) => [key, value.trim()])
  ); 

  clearFieldErrors()
  hideFormError();

  const errors = validatePlant(data);

  if (!errors.name && plantNameExists(data.name, state.plants, state.editingId)) {
    errors.name = `"${data.name}" already exists.`;
  }

  if (Object.keys(errors).length > 0) {
    showFieldErrors(errors); 
    return;
  }

  data.quantity = Number(data.quantity);
  data.price = Number(data.price);

  try {
    if (state.editingId) {

      const updated = await updatePlant(state.editingId, data);
      state.plants = state.plants.map((p) => (p.id === updated.id ? updated : p));
    } else {
      data.id = crypto.randomUUID(); 
      const created = await createPlant(data);
      state.plants.push(created);
    }

    refresh();
    form.reset();
    dialog.close();
  } catch (error) {
    console.error(error);
    showFormError(error.message);
  }


})


// edit and delete handling

const deleteDialog = document.querySelector("#delete-dialog");
const deleteMessage = document.querySelector("#delete-message");
const deleteError = document.querySelector("#delete-error");
const deleteConfirm = document.querySelector("#delete-confirm");

let deletingPlant = null;

document.querySelector("#delete-cancel").addEventListener("click", () => deleteDialog.close());

deleteDialog.addEventListener("close", () => {
  deletingPlant = null;
});

deleteConfirm.addEventListener("click", async () => {
  if (!deletingPlant) return;

  const id = deletingPlant.id; 

  deleteConfirm.disabled = true;
  deleteConfirm.textContent = "Deleting...";

  try {
    await deletePlant(id);
    state.plants = state.plants.filter((p) => String(p.id) !== String(id));
    refresh();
    deleteDialog.close();
  } catch (error) {
    console.error(error);
    deleteError.textContent = error.message; 
    deleteError.classList.remove("hidden");
  } finally {
    deleteConfirm.disabled = false;
    deleteConfirm.textContent = "Delete";
  }
});



plantsContainer.addEventListener("click", async (e) => {
  const button = e.target.closest("button[data-action]");
  if (!button) return;

  const id = button.dataset.id;
  const plant = state.plants.find((p) => p.id === id);

  if (button.dataset.action === "edit") {
    console.log("Edit plant", id);    
    
    hideFormError();
    clearFieldErrors();
    state.editingId = id;
    fillPlantForm(plant);
    setFormMode("edit");
    dialog.showModal();
  }

  if (button.dataset.action === "delete") {
    deletingPlant = plant;
    deleteMessage.textContent = `"${plant.name}" will be removed from your inventory. This can't be undone.`;
    deleteError.classList.add("hidden");
    deleteDialog.showModal();
  }
});

// handling search and filtring 
const searchInput = document.querySelector("#searchInput");
const categorySelect = document.querySelector("#categorySelect");
const sortSelect = document.querySelector("#sortSelect");

// charge the plants that match the filter
const PAGE_SIZE = 8;
const loadVisiblePlants = async () => {
  try {
    const [sortBy, order] = state.sortBy.split("-"); 

    const {plants , total} = await filterPlants(state.search, state.category, sortBy, order, state.page, PAGE_SIZE);

    state.totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > state.totalPages) {
      state.page = state.totalPages;
      await loadVisiblePlants();
      return;
    }
    showPlants(plants);   
    showPagination(state.page, state.totalPages);
  } catch (error) {
    console.error(error);
    showPlantsError(error.message);
  }
};


document.querySelector("#prev-page").addEventListener("click", () => {
  state.page--;
  loadVisiblePlants();
  document.querySelector("#plants").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#next-page").addEventListener("click", () => {
  state.page++;
  loadVisiblePlants();
  document.querySelector("#plants").scrollIntoView({ behavior: "smooth" });
});



//handling searchin for a plant
let timer;
searchInput.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.search = searchInput.value.trim();
    state.page = 1; 
    loadVisiblePlants();
  }, 300);
});

// handling selecting a new category
categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  state.page = 1; 
  loadVisiblePlants();
});

// handling the sort
sortSelect.addEventListener("change", () => {
  state.sortBy = sortSelect.value;
  state.page = 1; 
  loadVisiblePlants();
});


// refresh function helper
const refresh = ()=>{
 

    fillCategoryOptions(state.plants, state.category);
    hidePlantsError();
    showStats(state.plants);
    showStockAlert(state.plants);
    loadVisiblePlants()
}









const main = async()=>{
    
    try {
        
        state.plants = await getPlantsData();

        refresh()
    } catch (error) {
        console.error(error)
        showPlantsError(error.message);
    }

    const saved = getSavedCity();
    if (saved) {
      state.city = saved.placeId;
      state.cityName = saved.name;
    }
    await loadWeather(state.city, state.cityName);

}
main();