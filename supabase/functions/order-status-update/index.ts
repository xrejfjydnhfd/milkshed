import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface StatusUpdatePayload {
  orderId: string;
  status: string;
  deliveryPartnerId?: string;
  paymentStatus?: string;
}

// Status messages for different recipients
const customerStatusMessages: Record<string, { title: string; message: string }> = {
  accepted: { title: "Order Accepted ✅", message: "Your order has been accepted by the seller" },
  preparing: { title: "Order Preparing 👨‍🍳", message: "Your order is being prepared" },
  ready: { title: "Order Ready 📦", message: "Your order is ready for pickup by delivery partner" },
  assigned: { title: "Delivery Assigned 🚴", message: "A delivery partner has been assigned to your order" },
  picked: { title: "Order Picked Up 📦", message: "Your order has been picked up and is on the way!" },
  delivering: { title: "Out for Delivery 🛵", message: "Your order is on the way! Track live location" },
  arrived: { title: "Delivery Partner Arrived 📍", message: "Delivery partner has arrived at your location" },
  delivered: { title: "Order Delivered ✅", message: "Your order has been delivered successfully!" },
  cancelled: { title: "Order Cancelled ❌", message: "Your order has been cancelled" },
  failed: { title: "Delivery Failed ⚠️", message: "Delivery could not be completed. We'll reassign soon." },
};

const sellerStatusMessages: Record<string, { title: string; message: string }> = {
  picked: { title: "Order Picked Up", message: "Delivery partner has picked up the order" },
  delivered: { title: "Order Delivered", message: "Order has been successfully delivered" },
  failed: { title: "Delivery Failed", message: "Delivery failed - order may need reassignment" },
  cancelled: { title: "Order Cancelled", message: "The order has been cancelled" },
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    const payload: StatusUpdatePayload = await req.json();
    console.log("Updating order status:", payload);

    // Get order details
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select("*")
      .eq("id", payload.orderId)
      .single();

    if (orderError) {
      console.error("Error fetching order:", orderError);
      throw orderError;
    }

    // Update order status
    const updateData: Record<string, unknown> = { 
      status: payload.status,
      updated_at: new Date().toISOString(),
    };
    
    if (payload.deliveryPartnerId) {
      updateData.delivery_partner_id = payload.deliveryPartnerId;
    }
    
    if (payload.paymentStatus) {
      updateData.payment_status = payload.paymentStatus;
    }
    
    if (payload.status === "delivered") {
      updateData.delivered_at = new Date().toISOString();
      // Mark COD as paid when delivered
      if (order.payment_mode === "cod") {
        updateData.payment_status = "paid";
      }
    }

    const { error: updateError } = await supabase
      .from("orders")
      .update(updateData)
      .eq("id", payload.orderId);

    if (updateError) {
      console.error("Error updating order:", updateError);
      throw updateError;
    }

    // Send notification to customer
    const customerStatus = customerStatusMessages[payload.status];
    if (customerStatus) {
      await supabase.from("notifications").insert({
        user_id: order.customer_id,
        title: customerStatus.title,
        message: `${customerStatus.message} - Order #${order.order_number}`,
        type: "order",
        reference_id: payload.orderId,
        is_read: false,
      });
    }

    // Send notification to seller for relevant statuses
    if (order.seller_id) {
      const sellerStatus = sellerStatusMessages[payload.status];
      if (sellerStatus) {
        // Get seller user_id
        const { data: seller } = await supabase
          .from("sellers")
          .select("user_id")
          .eq("id", order.seller_id)
          .single();
          
        if (seller?.user_id) {
          await supabase.from("notifications").insert({
            user_id: seller.user_id,
            title: sellerStatus.title,
            message: `${sellerStatus.message} - Order #${order.order_number}`,
            type: "order",
            reference_id: payload.orderId,
            is_read: false,
          });
        }
      }
    }

    // If delivery partner assigned, send notification to them
    if (payload.status === "assigned" && payload.deliveryPartnerId) {
      const paymentInfo = order.payment_mode === "cod" 
        ? `💵 COD - Collect ₹${order.total_amount}` 
        : "✅ Paid Online";
        
      await supabase.from("notifications").insert({
        user_id: payload.deliveryPartnerId,
        title: "🆕 New Delivery Task!",
        message: `Order #${order.order_number} assigned • ${paymentInfo}`,
        type: "delivery",
        reference_id: payload.orderId,
        is_read: false,
      });
    }

    // Handle failed/cancelled - notify admin and unassign
    if (payload.status === "failed" || payload.status === "cancelled") {
      // Log for admin review
      console.log(`Order ${order.order_number} marked as ${payload.status} - needs reassignment`);
      
      // Could send notification to admin here if admin user ID is known
      // For now, the order will appear in admin queue automatically
    }

    console.log("Order status updated successfully with cross-app sync");

    return new Response(
      JSON.stringify({ 
        success: true, 
        order: { ...order, status: payload.status },
        notificationsSent: true,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error in order-status-update function:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
