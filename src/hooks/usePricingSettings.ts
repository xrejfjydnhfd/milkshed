import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

const PricingSchema = z.object({
  delivery: z
    .object({
      milkDahiUpTo15Kg: z.number().nonnegative(),
      milkDahiAbove15Kg: z.number().nonnegative(),
      paneerDeliveryFee: z.number().nonnegative(),
      defaultDeliveryFee: z.number().nonnegative(),
      freeDeliveryThreshold: z.number().nonnegative(),
    })
    .passthrough(),
  products: z.record(z.number().nonnegative()).default({}),
});

export type PricingSettings = z.infer<typeof PricingSchema>;

export function usePricingSettings() {
  const [pricing, setPricing] = useState<PricingSettings | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchPricing = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("app_settings")
      .select("value")
      .eq("key", "pricing")
      .maybeSingle();

    if (error || !data?.value) {
      setPricing(null);
      setLoading(false);
      return;
    }

    const parsed = PricingSchema.safeParse(data.value);
    setPricing(parsed.success ? parsed.data : null);
    setLoading(false);
  };

  useEffect(() => {
    fetchPricing();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const savePricing = async (next: PricingSettings) => {
    // Validate strictly before sending to backend
    const parsed = PricingSchema.safeParse(next);
    if (!parsed.success) {
      return { error: new Error("Invalid pricing payload") };
    }

    const { error } = await supabase
      .from("app_settings")
      // Supabase Json typing is strict; pricing payload is JSON-serializable.
      .upsert([{ key: "pricing", value: parsed.data as unknown as any }], { onConflict: "key" });
    if (!error) setPricing(parsed.data);
    return { error };
  };

  return { pricing, loading, refetch: fetchPricing, savePricing };
}
