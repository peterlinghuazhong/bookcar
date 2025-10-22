import Header from "../components/Header";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { getCart, updateCart } from "../utils/cart";
import { toast } from "sonner";
import validator from "email-validator";
import { createOrder } from "../utils/api_orders";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import { useCookies } from "react-cookie";

const CheckoutPage = () => {
  const [cookies] = useCookies(["currentuser"]);
  const { currentuser = {} } = cookies;
  const { token = "", email = "", name = "" } = currentuser;

  // Load cart from local storage
  const [cart, setCart] = useState(getCart());
  const [loading, setLoading] = useState(false);

  // ✅ Helper to calculate total
  const getCartTotal = () => {
    return cart.reduce((total, car) => total + car.quantity * car.price, 0);
  };

  // ✅ Handle checkout
  const handleCheckout = async () => {
    if (!name || !email) {
      toast.error("Please fill up all the fields");
      return;
    }

    if (!validator.validate(email)) {
      toast.error("Please use a valid email address");
      return;
    }

    try {
      setLoading(true);

      const totalPrice = getCartTotal();

      // ✅ FIX: The backend expects `cars`, not `cart` or `products`
      // So we rename cart → cars
      const cars = cart.map((item) => ({
        _id: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      }));

      const response = await createOrder(name, email, cars, totalPrice);

      toast.success("Order created successfully!");

      // If your backend returns a payment URL:
      if (response.billplz_url) {
        window.location.href = response.billplz_url;
      } else {
        // Otherwise just clear cart & stay on page
        updateCart([]); // clear cart
        setCart([]);
      }
    } catch (error) {
      console.log("Checkout failed:", error);
      toast.error(error.response?.data?.message || "Failed to create order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header current="checkout" title="Checkout" />
      <Container maxWidth="lg" sx={{ textAlign: "center" }}>
        <Grid container spacing={2}>
          {/* LEFT SIDE: Contact Info */}
          <Grid item xs={12} md={6}>
            <Typography variant="h5" mb={4}>
              Contact Information
            </Typography>
            <Box mb={2}>
              <TextField
                label="Name"
                variant="outlined"
                fullWidth
                value={name}
                disabled
              />
            </Box>
            <Box mb={2}>
              <TextField
                label="Email"
                variant="outlined"
                fullWidth
                value={email}
                disabled
              />
            </Box>
            <Box mb={2}>
              <Button fullWidth variant="contained" onClick={handleCheckout}>
                Pay ${getCartTotal().toFixed(2)}
              </Button>
            </Box>
          </Grid>

          {/* RIGHT SIDE: Order Summary */}
          <Grid item xs={12} md={6}>
            <Typography variant="h5">Your Order Summary</Typography>
            <TableContainer component={Paper}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>Car</TableCell>
                    <TableCell align="right">Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cart.length > 0 ? (
                    cart.map((car) => (
                      <TableRow key={car._id}>
                        <TableCell>{car.name}</TableCell>
                        <TableCell align="right">
                          ${(car.price * car.quantity).toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={2} align="center">
                        No cars added to cart yet
                      </TableCell>
                    </TableRow>
                  )}
                  <TableRow>
                    <TableCell align="right">
                      <b>Total:</b>
                    </TableCell>
                    <TableCell align="right">
                      ${getCartTotal().toFixed(2)}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      </Container>

      <Backdrop sx={{ color: "#fff", zIndex: 9999 }} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
    </>
  );
};

export default CheckoutPage;
