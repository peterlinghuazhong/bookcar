// utils/api_reviews.js
import axios from "axios";
import { API_URL } from "./constants";

// ✅ Get all reviews
export const getReviews = async () => {
  const response = await axios.get(API_URL + "reviews");
  return response.data;
};

// ✅ Add new review
export const addNewReview = async (username, comment) => {
  const response = await axios.post(API_URL + "reviews", {
    username,
    comment,
  });
  return response.data;
};

// ✅ Update existing review
export const updateReview = async (id, username, comment) => {
  const response = await axios.put(`${API_URL}reviews/${id}`, {
    username,
    comment,
  });
  return response.data;
};

// ✅ Delete review
export const deleteReview = async (id) => {
  const response = await axios.delete(`${API_URL}reviews/${id}`);
  return response.data;
};
