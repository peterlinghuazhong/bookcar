import axios from "axios";

import { API_URL } from "./constants";

export async function getCars(category, page = 1) {
  const response = await axios.get(
    API_URL +
      "cars?page=" +
      page +
      (category === "all" ? "" : "&category=" + category)
  );
  // http://localhost:5123/cars?page=1&category=Consoles
  return response.data;
}

export async function getCar(id) {
  const response = await axios.get(API_URL + "cars/" + id);
  // GET http://localhost:5123/cars/68a56c5c2a01f899adb75255
  return response.data;
}

export async function addCar(name, description, price, category, image, token) {
  const response = await axios.post(
    API_URL + "cars",
    {
      name: name,
      description: description,
      price: price,
      category,
      image,
    },
    {
      headers: {
        Authorization: "Bearer " + token,
        // Bearer jdke0fje00ifi0o...
      },
    }
  );
  return response.data;
}

export async function updateCar(
  id,
  name,
  description,
  price,
  category,
  image,
  token
) {
  // PUT http://localhost:5123/products/68a56c5c2a01f899adb75255
  const response = await axios.put(
    API_URL + "cars/" + id,
    {
      name: name,
      description: description,
      price: price,
      category,
      image,
    },
    {
      headers: {
        Authorization: "Bearer " + token,
      },
    }
  );
  return response.data;
}

export async function deleteCar(id, token) {
  // DELETE http://localhost:5123/products/68a56c5c2a01f899adb75255
  const response = await axios.delete(API_URL + "cars/" + id, {
    headers: {
      Authorization: "Bearer " + token,
    },
  });
  return response.data;
}
