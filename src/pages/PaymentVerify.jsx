import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router"; // ✅ should be react-router-dom, not react-router
import { verifyPayment } from "../utils/api_payment";

const PaymentVerify = () => {
  const [searchParams] = useSearchParams(); // lowercase variable
  const billplz_id = searchParams.get("billplz[id]");
  const billplz_paid = searchParams.get("billplz[paid]");
  const billplz_paid_at = searchParams.get("billplz[paid_at]");
  const billplz_x_signature = searchParams.get("billplz[x_signature]");
  const navigate = useNavigate();

  useEffect(() => {
    if (
      !billplz_id ||
      !billplz_paid ||
      !billplz_paid_at ||
      !billplz_x_signature
    ) {
      console.error("Missing Billplz params");
      navigate("/orders");
      return;
    }

    verifyPayment(
      billplz_id,
      billplz_paid,
      billplz_paid_at,
      billplz_x_signature
    )
      .then((updatedOrder) => {
        console.log("✅ Payment verified:", updatedOrder);

        // Clear the cart
        localStorage.removeItem("cart");

        // Redirect user to orders page
        navigate("/orders");
      })
      .catch((error) => {
        console.error("❌ Payment verification failed:", error);
        navigate("/orders"); // still navigate, maybe show failed state later
      });
  }, [
    billplz_id,
    billplz_paid,
    billplz_paid_at,
    billplz_x_signature,
    navigate,
  ]);

  return (
    <div style={{ textAlign: "center", marginTop: "20vh", fontSize: "18px" }}>
      Please wait while we verify your transaction.
      <br />
      Do not close this window or go back.
    </div>
  );
};

export default PaymentVerify;
