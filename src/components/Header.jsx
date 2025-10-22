import { Link } from "react-router";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router";

const Header = ({ current, title = "Welcome To My Car Booking" }) => {
  const [cookies, , removeCookie] = useCookies(["currentuser"]);
  const navigate = useNavigate();
  const { currentuser } = cookies;

  const isLoggedIn = !!currentuser;
  const isAdmin = currentuser?.role === "admin";

  const handleLogout = () => {
    removeCookie("currentuser");
    navigate("/");
  };

  return (
    <Box
      sx={{
        py: 4,
        textAlign: "center",
        borderBottom: "1px solid #ddd",
        mb: 3,
      }}
    >
      {/* Title */}
      <Typography variant="h3" sx={{ fontWeight: "700" }}>
        {title}
      </Typography>

      {/* Logged in info */}
      {isLoggedIn && (
        <Typography variant="body1" align="center" sx={{ mt: 1 }}>
          Logged in as: <strong>{currentuser.name}</strong> ({currentuser.email}
          )
          <br />
          Role: <strong>{currentuser.role}</strong>
        </Typography>
      )}

      {/* Navigation buttons */}
      <Box
        sx={{ display: "flex", gap: "10px", justifyContent: "center", mt: 2 }}
      >
        {/* 🏠 Home */}
        <Button
          component={Link}
          to="/"
          variant={current === "home" ? "contained" : "outlined"}
        >
          Home
        </Button>

        {/* 🔐 Not logged in */}
        {!isLoggedIn && (
          <>
            <Button
              component={Link}
              to="/login"
              variant={current === "login" ? "contained" : "outlined"}
            >
              Login
            </Button>
            <Button
              component={Link}
              to="/signup"
              variant={current === "signup" ? "contained" : "outlined"}
            >
              Sign Up
            </Button>
          </>
        )}

        {/* 👤 Logged-in user (non-admin) */}
        {isLoggedIn && !isAdmin && (
          <>
            <Button
              component={Link}
              to="/orders"
              variant={current === "orders" ? "contained" : "outlined"}
            >
              My Orders
            </Button>
            <Button
              component={Link}
              to="/favourites"
              variant={current === "favourites" ? "contained" : "outlined"}
            >
              My Favourites
            </Button>

            {/* 🛒 Add Cart button here */}
            <Button
              component={Link}
              to="/cart"
              variant={current === "cart" ? "contained" : "outlined"}
            >
              My Cart
            </Button>

            {/* 💳 Checkout shortcut */}
          </>
        )}

        {/* 🛠️ Admin */}
        {isLoggedIn && isAdmin && (
          <>
            <Button
              component={Link}
              to="/orders"
              variant={current === "orders" ? "contained" : "outlined"}
            >
              Manage Orders
            </Button>
            <Button
              component={Link}
              to="/categories"
              variant={current === "categories" ? "contained" : "outlined"}
            >
              Manage Categories
            </Button>
            <Button
              component={Link}
              to="/reviews"
              variant={current === "reviews" ? "contained" : "outlined"}
            >
              Manage Reviews
            </Button>
            <Button
              component={Link}
              to="/favourites"
              variant={current === "favourites" ? "contained" : "outlined"}
            >
              Manage Favourites
            </Button>

            {/* 🛒 Admin Cart access too */}
            <Button
              component={Link}
              to="/cart"
              variant={current === "cart" ? "contained" : "outlined"}
            >
              Cart
            </Button>
          </>
        )}

        {/* 🚪 Logout */}
        {isLoggedIn && (
          <Button variant="outlined" color="error" onClick={handleLogout}>
            Logout
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default Header;
