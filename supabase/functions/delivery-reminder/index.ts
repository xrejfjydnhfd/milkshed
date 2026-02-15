import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    console.log("Processing delivery reminders...");

    // Get today's date
    const today = new Date().toISOString().split('T')[0];

    // Fetch subscriptions with delivery scheduled for today
    const { data: subscriptions, error: subError } = await supabase
      .from("subscriptions")
      .select("*")
      .eq("status", "active")
      .eq("next_delivery_date", today);

    if (subError) {
      console.error("Error fetching subscriptions:", subError);
      throw subError;
    }

    console.log(`Found ${subscriptions?.length || 0} subscriptions for today`);

    const notifications = [];

    // Create reminder notifications for each subscription
    for (const subscription of subscriptions || []) {
      const notification = {
        user_id: subscription.customer_id,
        title: "Delivery Reminder 🥛",
        message: `Your ${subscription.product_name} (${subscription.quantity} qty) will be delivered ${subscription.time_slot ? `at ${subscription.time_slot}` : 'today'}`,
        type: "delivery",
        reference_id: subscription.id,
        is_read: false,
      };

      const { error: notifError } = await supabase
        .from("notifications")
        .insert(notification);

      if (!notifError) {
        notifications.push(notification);
        console.log(`Sent reminder for subscription ${subscription.id}`);
      } else {
        console.error(`Error sending notification for ${subscription.id}:`, notifError);
      }
    }

    // Also check for orders scheduled for today
    const { data: orders, error: orderError } = await supabase
      .from("orders")
      .select("*")
      .in("status", ["ready", "assigned", "picked"])
      .gte("created_at", `${today}T00:00:00`)
      .lte("created_at", `${today}T23:59:59`);

    if (!orderError && orders) {
      for (const order of orders) {
        const statusMessages: Record<string, string> = {
          ready: "Your order is ready and will be delivered soon",
          assigned: "A delivery partner has been assigned to your order",
          picked: "Your order is on its way!",
        };

        const notification = {
          user_id: order.customer_id,
          title: "Order Update 📦",
          message: statusMessages[order.status] || "Your order is being processed",
          type: "order",
          reference_id: order.id,
          is_read: false,
        };

        // Check if we already sent a similar notification today
        const { data: existing } = await supabase
          .from("notifications")
          .select("id")
          .eq("user_id", order.customer_id)
          .eq("reference_id", order.id)
          .eq("title", "Order Update 📦")
          .gte("created_at", `${today}T00:00:00`)
          .single();

        if (!existing) {
          await supabase.from("notifications").insert(notification);
          notifications.push(notification);
        }
      }
    }

    console.log(`Total reminders sent: ${notifications.length}`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Sent ${notifications.length} delivery reminders`,
        count: notifications.length 
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error in delivery-reminder function:", error);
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
