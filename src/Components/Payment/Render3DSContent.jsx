import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setOrderDetails } from "../../Actions/OrderActions";

const Render3DSContent = () => {
  const encodedHtmlContent = useSelector((state) => state.order.threeDSHtmlContent);
  const [decodedContent, setDecodedContent] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    
    const guestContent = localStorage.getItem('guest_3ds_content');
    
    if (guestContent) {
      
      setDecodedContent(atob(guestContent));
      
      localStorage.removeItem('guest_3ds_content');
    } else if (encodedHtmlContent) {
      
      setDecodedContent(atob(encodedHtmlContent));
    }
  }, [encodedHtmlContent]);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === "3ds_complete") {
        try {
          const orderDto = event.data.data;
          
          
          const isGuestCheckout = localStorage.getItem('is_guest_checkout') === 'true';
          
          if (isGuestCheckout) {
            
            localStorage.setItem('guest_order_details', JSON.stringify(orderDto));
            
            localStorage.removeItem('is_guest_checkout');
            navigate("/thank-you");
          } else {
            
            dispatch(setOrderDetails(orderDto));
            navigate("/thank-you");
          }
        } catch (error) {
          console.error("Error processing 3DS response:", error);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [dispatch, navigate]);

  if (!decodedContent) {
    return <div className="animate-pulse font-bold text-2xl">Loading...</div>;
  }

  return (
    <iframe
      title="3D Secure"
      srcDoc={decodedContent}
      style={{ width: "100%", height: "600px", border: "none" }}
    />
  );
};

export default Render3DSContent;
