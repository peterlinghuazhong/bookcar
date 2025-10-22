import { Link } from "react-router";
import { Button } from "@mui/material";
import Header from "../components/Header";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import { useState, useEffect } from "react";
import { getCars, deleteCar } from "../utils/api_cars";
import Swal from "sweetalert2";
import { toast } from "sonner";
import { getCategories } from "../utils/api_categories";
import { API_URL } from "../utils/constants";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router";

const Car = () => {
  const [cookies] = useCookies(["currentuser"]);
  const { currentuser = {} } = cookies;
  const { token = "", role = "user" } = currentuser;
  const isLoggedIn = !!token;
  const navigate = useNavigate();

  // state
  const [cars, setCars] = useState([]);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("all");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCars(category, page).then((data) => setCars(data));
  }, [category, page]);

  useEffect(() => {
    getCategories().then((data) => setCategories(data));
  }, []);

  const handleCarDelete = async (id) => {
    Swal.fire({
      title: "Are you sure you want to delete this car?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await deleteCar(id, token);
        const updatedCars = await getCars(category, page);
        setCars(updatedCars);
        toast.success("Car has been deleted");
      }
    });
  };

  const handleViewDetails = (id) => {
    if (!isLoggedIn) {
      Swal.fire({
        title: "Login Required",
        text: "You need to login to view car details.",
        icon: "info",
        confirmButtonText: "Go to Login",
      }).then(() => navigate("/login"));
      return;
    }
    navigate(`/cars/${id}`);
  };

  return (
    <>
      <Header current="home" />
      <Container>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: "700" }}>
            Cars
          </Typography>
          {role === "admin" && (
            <Button
              component={Link}
              to="/cars/new"
              variant="contained"
              color="success"
            >
              Add New
            </Button>
          )}
        </Box>

        <Box sx={{ paddingBottom: "10px" }}>
          <FormControl sx={{ minWidth: "250px" }}>
            <InputLabel
              id="demo-simple-select-label"
              sx={{ backgroundColor: "white", paddingRight: "5px" }}
            >
              Filter By Category
            </InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={category}
              label="Category"
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
            >
              <MenuItem value="all">All</MenuItem>
              {categories.map((cat) => (
                <MenuItem value={cat._id} key={cat._id}>
                  {cat.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Grid container spacing={4}>
          {cars.map((car) => (
            <Grid item xs={12} sm={12} md={6} lg={4} key={car._id}>
              <Card>
                <CardMedia
                  component="img"
                  height="200"
                  image={
                    API_URL +
                    (car.image ? car.image : "uploads/default_image.png")
                  }
                />
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" sx={{ minHeight: "64px" }}>
                    {car.name}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      pt: 2,
                    }}
                  >
                    <Chip label={"$" + car.price} color="success" />
                    <Chip
                      label={car.category ? car.category.label : ""}
                      color="primary"
                    />
                  </Box>
                </CardContent>

                <CardActions sx={{ display: "block", px: 3, pb: 3 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={() => handleViewDetails(car._id)}
                  >
                    View Details
                  </Button>

                  {role === "admin" && (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        pt: 2,
                      }}
                    >
                      <Button
                        component={Link}
                        to={`/cars/${car._id}/edit`}
                        variant="contained"
                        color="info"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleCarDelete(car._id)}
                      >
                        Delete
                      </Button>
                    </Box>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {cars.length === 0 && (
          <Typography variant="h5" align="center" py={3}>
            No more cars.
          </Typography>
        )}

        <Box
          sx={{
            pt: 2,
            pb: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button
            variant="contained"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <span>Page: {page}</span>
          <Button
            variant="contained"
            disabled={cars.length === 0}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </Box>
      </Container>
    </>
  );
};

export default Car;
