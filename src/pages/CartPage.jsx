// src/pages/CartPage.jsx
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
import { useNavigate } from "react-router";
import { useState } from "react";
import { getCart, updateCart } from "../utils/cart";

const CartPage = () => {
  // ✅ load the cart cars from local storage
  const [cart, setCart] = useState(getCart());
  const navigate = useNavigate();

  // ✅ calculate total
  const getCartTotal = () => {
    return cart.reduce((total, car) => total + car.quantity * car.price, 0);
  };

  // ✅ remove car from cart
  const removeCarFromCart = (car) => {
    const updatedCart = cart.filter((item) => item._id !== car._id);
    updateCart(updatedCart);
    setCart(updatedCart);
  };

  // ✅ navigate to checkout
  const handleCheckout = () => {
    navigate("/checkout", { state: { cart } });
  };

  return (
    <>
      <Header current="cart" title="Cart" />
      <Container maxWidth="lg" sx={{ textAlign: "center" }}>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="cart table">
            <TableHead>
              <TableRow>
                <TableCell>Car</TableCell>
                <TableCell align="right">Price (RM)</TableCell>
                <TableCell align="right">Quantity</TableCell>
                <TableCell align="right">Total (RM)</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {cart.length > 0 ? (
                cart.map((car) => (
                  <TableRow key={car._id}>
                    <TableCell>{car.name}</TableCell>
                    <TableCell align="right">{car.price}</TableCell>
                    <TableCell align="right">{car.quantity}</TableCell>
                    <TableCell align="right">
                      {(car.price * car.quantity).toFixed(2)}
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => removeCarFromCart(car)}
                      >
                        Remove
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5}>
                    No car has been added to the cart yet.
                  </TableCell>
                </TableRow>
              )}
              {cart.length > 0 && (
                <TableRow>
                  <TableCell colSpan={3}></TableCell>
                  <TableCell align="right">
                    <strong>Total:</strong> RM {getCartTotal().toFixed(2)}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {cart.length > 0 && (
          <Box sx={{ pt: 3, display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleCheckout}
            >
              Checkout
            </Button>
          </Box>
        )}
      </Container>
    </>
  );
};

export default CartPage;
