import { useState, useEffect } from "react";
import Header from "../components/Header";
import {
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  CircularProgress,
  Box,
  Typography,
} from "@mui/material";
import { useCookies } from "react-cookie";
import Swal from "sweetalert2";
import { toast } from "sonner";
import { getOrders, updateOrder, deleteOrder } from "../utils/api_orders";

const OrderPage = () => {
  const [cookies] = useCookies(["currentuser"]);
  const { currentuser = {} } = cookies;
  const { token = "", role = "user" } = currentuser;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getOrders(token);
      setOrders(data);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) loadOrders();
  }, [token]);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await updateOrder(id, newStatus, token);
      toast.success("Status updated");
      loadOrders();
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleOrderDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete order?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it",
    });

    if (result.isConfirmed) {
      try {
        await deleteOrder(id, token);
        toast.info("Order deleted");
        loadOrders();
      } catch {
        toast.error("Failed to delete order");
      }
    }
  };

  return (
    <>
      <Header current="orders" title="My Orders" />
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {loading ? (
          <Box display="flex" justifyContent="center" py={5}>
            <CircularProgress />
          </Box>
        ) : orders.length === 0 ? (
          <Typography variant="h6" align="center" sx={{ mt: 4 }}>
            You have no orders yet.
          </Typography>
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Customer</TableCell>
                  <TableCell>Cars</TableCell>
                  <TableCell>Total Price</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Created At</TableCell>
                  <TableCell>Payment Date</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order._id}>
                    <TableCell>
                      <b>{order.customerName}</b>
                      <div>({order.customerEmail})</div>
                    </TableCell>

                    <TableCell>
                      {order.cars?.map((car, i) => (
                        <div key={i}>{car.name}</div>
                      ))}
                    </TableCell>

                    <TableCell>RM {order.totalPrice?.toFixed(2)}</TableCell>

                    <TableCell>
                      <FormControl fullWidth>
                        <InputLabel>Status</InputLabel>
                        <Select
                          value={order.status}
                          label="Status"
                          disabled={role === "user"}
                          onChange={(e) =>
                            handleStatusUpdate(order._id, e.target.value)
                          }
                        >
                          <MenuItem value="pending">Pending</MenuItem>
                          <MenuItem value="paid">Paid</MenuItem>
                          <MenuItem value="failed">Failed</MenuItem>
                          <MenuItem value="completed">Completed</MenuItem>
                        </Select>
                      </FormControl>
                    </TableCell>

                    <TableCell>
                      {new Date(order.createdAt).toLocaleString()}
                    </TableCell>

                    <TableCell>
                      {order.paid_at
                        ? new Date(order.paid_at).toLocaleString()
                        : "—"}
                    </TableCell>

                    <TableCell align="right">
                      {role === "admin" ? (
                        <Button
                          variant="contained"
                          color="error"
                          onClick={() => handleOrderDelete(order._id)}
                        >
                          Delete
                        </Button>
                      ) : (
                        "-"
                      )}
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

export default OrderPage;
