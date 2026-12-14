const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;
const quantityRegex = /^\d+$/;
const priceRegex = /^\d+([.,]\d{1,2})?$/;
const imageRegex = /^https?:\/\/\S+\.\S+$/i;

export const validatePlant = (data) => {
  const errors = {};

  const requiredFields = [
    "name",
    "scientificName",
    "category",
    "exposition",
    "watering",
    "quantity",
    "price",
  ];

  for (const field of requiredFields) {
    if (data[field] === "") {
      errors[field] = "This field is required";
    }
  }

  if (!errors.name && !nameRegex.test(data.name)) {
    errors.name = "Use 2 to 40 characters: letters, spaces, hyphens or apostrophes";
  }

  if (!errors.quantity && !quantityRegex.test(data.quantity)) {
    errors.quantity = "Use a whole number, 0 or more";
  }

  if (!errors.price) {
    const price = Number(data.price.replace(",", "."));

    if (!priceRegex.test(data.price) || price <= 0) {
      errors.price = "Use a number above 0 with at most 2 decimals";
    }
  }

  if (data.image !== "" && !imageRegex.test(data.image)) {
    errors.image = "Use a link starting with http:// or https://";
  }

  return errors;
};

export const normalize = (text) => {
  let result = text.trim();
  result = result.toLowerCase();
  result = result.normalize("NFD");
  result = result.replace(/[\u0300-\u036f]/g, "");
  result = result.replace(/\s+/g, " ");
  return result;
};

export const plantNameExists = (name, plants, ignoreId = null) => {
  const newName = normalize(name);

  for (const plant of plants) {
    if (String(plant.id) === String(ignoreId)) {
      continue;
    }

    if (normalize(plant.name) === newName) {
      return true;
    }
  }

  return false;
};