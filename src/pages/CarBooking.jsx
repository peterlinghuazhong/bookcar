import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  CircularProgress,
  Divider,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { toast } from "sonner";
import { useCookies } from "react-cookie";
import { API_URL } from "../utils/constants";
import { getCar } from "../utils/api_cars";
import { getCategories } from "../utils/api_categories";
import {
  getFavourites,
  addNewFavourite,
  deleteFavourite,
} from "../utils/api_favourites";
import { getReviews, addNewReview } from "../utils/api_reviews";
import { addToCart } from "../utils/cart";

const CarBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cookies] = useCookies(["currentuser"]);
  const userId = cookies.currentuser?._id;
  const username = cookies.currentuser?.name || "Guest";

  const [car, setCar] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState("");
  const [favourites, setFavourites] = useState([]);
  const [isFavourite, setIsFavourite] = useState(false);
  const [openBooking, setOpenBooking] = useState(false);
  const [pickupDate, setPickupDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);

  // 🧩 Load car, category, review, favourites
  useEffect(() => {
    (async () => {
      try {
        const [carData, categoryData, reviewData, favData] = await Promise.all([
          getCar(id),
          getCategories(),
          getReviews(),
          getFavourites(),
        ]);

        setCar(carData);
        setCategories(categoryData);

        const carReviews = reviewData.filter((r) => r.carid === id);
        setReviews(carReviews);

        setFavourites(favData);
        const favExists = favData.some(
          (f) => f.userid === userId && f.carid === id
        );
        setIsFavourite(favExists);
      } catch (error) {
        toast.error("Failed to load car info");
      } finally {
        setLoading(false);
      }
    })();
  }, [id, userId]);

  // ❤️ Favourite toggle
  const handleToggleFavourite = async () => {
    try {
      if (!userId) {
        toast.error("Please login first");
        navigate("/login");
        return;
      }

      if (isFavourite) {
        const favItem = favourites.find(
          (f) => f.userid === userId && f.carid === id
        );
        if (favItem) await deleteFavourite(favItem._id);
        toast.success("Removed from favourites");
      } else {
        await addNewFavourite(userId, id);
        toast.success("Added to favourites");
      }

      const favData = await getFavourites();
      setFavourites(favData);
      setIsFavourite(
        favData.some((f) => f.userid === userId && f.carid === id)
      );
    } catch {
      toast.error("Failed to update favourite");
    }
  };

  // 💬 Add review
  const handleAddReview = async () => {
    if (!comment.trim()) {
      toast.error("Please enter a review comment");
      return;
    }
    try {
      const newReview = await addNewReview(username, comment);
      setReviews([newReview, ...reviews]);
      setComment("");
      toast.success("Review added!");
    } catch {
      toast.error("Failed to add review");
    }
  };

  const handleOpenBooking = () => setOpenBooking(true);
  const handleCloseBooking = () => setOpenBooking(false);

  // ✅ Add to cart then go to CartPage
  const handleConfirmBooking = () => {
    if (!pickupDate || !returnDate) {
      toast.error("Please select both pickup and return dates");
      return;
    }

    addToCart({
      ...car,
      quantity: 1,
      pickupDate,
      returnDate,
    });

    toast.success("Car added to cart!");
    navigate("/cart"); // ✅ Go to Cart Page directly
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );

  if (!car)
    return (
      <Typography variant="h6" align="center" sx={{ mt: 6 }}>
        Car not found
      </Typography>
    );

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Button variant="outlined" sx={{ mb: 2 }} onClick={() => navigate("/")}>
          ← Back
        </Button>

        {car.image && (
          <Box
            component="img"
            src={`${API_URL.replace("/api/", "")}${car.image}`}
            alt={car.name}
            sx={{
              width: "100%",
              height: 300,
              objectFit: "cover",
              borderRadius: 2,
              mb: 3,
            }}
          />
        )}

        <Typography variant="h4">{car.name}</Typography>
        <Typography sx={{ mb: 2 }}>{car.description}</Typography>
        <Typography variant="body2" color="text.secondary">
          <strong>Category:</strong>{" "}
          {categories.find((c) => c._id === car.category)?.label ||
            car.category}
        </Typography>
        <Typography variant="body2" sx={{ mb: 3 }}>
          <strong>Price per day:</strong> RM {car.price}
        </Typography>

        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
          <Button
            variant="contained"
            color={isFavourite ? "error" : "primary"}
            onClick={handleToggleFavourite}
          >
            {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
          </Button>
          <Button
            variant="contained"
            color="success"
            onClick={handleOpenBooking}
          >
            Book This Car
          </Button>
        </Box>

        <Divider sx={{ my: 3 }} />
        <Typography variant="h5">Reviews</Typography>

        {reviews.length === 0 ? (
          <Typography>No reviews yet.</Typography>
        ) : (
          reviews.map((r) => (
            <Paper key={r._id} sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle2">
                {r.username || "Anonymous"}
              </Typography>
              <Typography>{r.comment}</Typography>
            </Paper>
          ))
        )}

        <Divider sx={{ my: 3 }} />
        <Typography variant="h6">Write a Review</Typography>
        <TextField
          fullWidth
          multiline
          rows={3}
          placeholder="Write your comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          sx={{ my: 2 }}
        />
        <Button variant="contained" onClick={handleAddReview}>
          Submit Review
        </Button>
      </Paper>

      {/* Booking Dialog */}
      <Dialog open={openBooking} onClose={handleCloseBooking} fullWidth>
        <DialogTitle>Book {car.name}</DialogTitle>
        <DialogContent>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
              <DatePicker
                label="Pickup Date"
                value={pickupDate}
                onChange={setPickupDate}
                minDate={new Date()}
                slotProps={{ textField: { fullWidth: true } }}
              />
              <DatePicker
                label="Return Date"
                value={returnDate}
                onChange={setReturnDate}
                minDate={pickupDate || new Date()}
                slotProps={{ textField: { fullWidth: true } }}
              />
            </Box>
          </LocalizationProvider>
          <Typography variant="subtitle2" sx={{ mt: 2 }}>
            Total: RM{" "}
            {pickupDate && returnDate
              ? car.price *
                Math.ceil(
                  (new Date(returnDate) - new Date(pickupDate)) / 86400000
                )
              : 0}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseBooking} color="secondary">
            Cancel
          </Button>
          <Button variant="contained" onClick={handleConfirmBooking}>
            Confirm Booking
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default CarBooking;
