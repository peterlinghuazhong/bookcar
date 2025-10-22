import Header from "../components/Header";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import { useState, useEffect } from "react";
import { getReviews, deleteReview } from "../utils/api_reviews";

const ReviewPage = () => {
  const [reviews, setReviews] = useState([]);

  // ✅ Load reviews on page load
  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const data = await getReviews();
      setReviews(data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  // ✅ Delete review
  const handleDelete = async (review) => {
    try {
      const reviewId = review.id || review._id || review.reviewid;
      if (!reviewId) {
        alert("Cannot delete — review ID missing.");
        return;
      }

      if (window.confirm("Are you sure you want to delete this review?")) {
        await deleteReview(reviewId);
        fetchReviews();
      }
    } catch (error) {
      console.error("Error deleting review:", error);
      alert("Failed to delete review. Check console for details.");
    }
  };

  return (
    <>
      <Header current="Reviews" />
      <Container maxWidth="lg" sx={{ textAlign: "center", mt: 4 }}>
        {/* ✅ Review Table */}
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="reviews table">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Username</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Comment</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reviews.length > 0 ? (
                reviews.map((review, index) => (
                  <TableRow
                    key={index}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell>{review.username}</TableCell>
                    <TableCell>{review.comment}</TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={() => handleDelete(review)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3}>No reviews available yet</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </>
  );
};

export default ReviewPage;
