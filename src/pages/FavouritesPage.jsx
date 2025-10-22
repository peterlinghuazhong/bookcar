import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Button,
  Box,
} from "@mui/material";
import Header from "../components/Header";
import { getFavourites, deleteFavourite } from "../utils/api_favourites";
import { addToCart } from "../utils/cart";
import { useNavigate } from "react-router";

const FavouritesPage = () => {
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Fetch favourites from backend
  const fetchFavourites = async () => {
    try {
      setLoading(true);
      const favData = await getFavourites();
      setFavourites(favData);
    } catch (err) {
      console.error("Error fetching favourites:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavourites();
  }, []);

  // ✅ Remove favourite
  const handleRemoveFavourite = async (id) => {
    try {
      await deleteFavourite(id);
      setFavourites(favourites.filter((fav) => fav._id !== id));
    } catch (err) {
      console.error("Failed to remove favourite:", err);
    }
  };

  // ✅ Add to cart and redirect
  const handleAddToCart = (fav) => {
    if (fav.carid) {
      addToCart({
        _id: fav.carid._id,
        name: fav.carid.name,
        price: fav.carid.price,
        image: fav.carid.image,
        quantity: 1,
      });
      navigate("/cart"); // redirect straight to cart page
    } else {
      alert("Car details missing!");
    }
  };

  if (loading) {
    return (
      <Container sx={{ mt: 10, textAlign: "center" }}>
        <CircularProgress />
        <Typography variant="body1" sx={{ mt: 2 }}>
          Loading your favourites...
        </Typography>
      </Container>
    );
  }

  return (
    <>
      <Header />
      <Container sx={{ mt: 10 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          ❤️ Your Favourite Cars
        </Typography>

        {favourites.length === 0 ? (
          <Typography variant="body1" sx={{ mt: 3 }}>
            You don’t have any favourite cars yet.
          </Typography>
        ) : (
          <TableContainer component={Paper} sx={{ mt: 3, borderRadius: 2 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: "bold" }}>Image</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Car Name</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Price</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>User</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {favourites.map((fav) => (
                  <TableRow key={fav._id}>
                    <TableCell>
                      {fav.carid?.image ? (
                        <img
                          src={fav.carid.image}
                          alt={fav.carid.name}
                          style={{ width: 100, borderRadius: 8 }}
                        />
                      ) : (
                        "No image"
                      )}
                    </TableCell>
                    <TableCell>{fav.carid?.name || "Unknown"}</TableCell>
                    <TableCell>
                      {fav.carid ? `RM ${fav.carid.price}` : "-"}
                    </TableCell>
                    <TableCell>
                      {fav.userid?.name || fav.userid?.email || "Unknown"}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Button
                          variant="contained"
                          color="error"
                          onClick={() => handleRemoveFavourite(fav._id)}
                        >
                          Remove
                        </Button>
                        <Button
                          variant="contained"
                          color="success"
                          onClick={() => handleAddToCart(fav)}
                        >
                          Add to Cart
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>
    </>
  );
};

export default FavouritesPage;
