// src/utils/api_favourites.js
import axios from "axios";
import { API_URL } from "./constants";

// ✅ Get all favourites
export const getFavourites = async () => {
  const response = await axios.get(API_URL + "favourites");
  return response.data;
};

// ✅ Add new favourite
export const addNewFavourite = async (userid, carid) => {
  const response = await axios.post(API_URL + "favourites", { userid, carid });
  return response.data;
};

// ✅ Delete favourite
export const deleteFavourite = async (id) => {
  const response = await axios.delete(API_URL + `favourites/${id}`);
  return response.data;
};
