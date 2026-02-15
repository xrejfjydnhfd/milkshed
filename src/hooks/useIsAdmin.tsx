import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

/**
 * Admin check is done against backend roles table.
 * Temporary fallback to `profile.role === 'admin'` is kept for backward-compat.
 */
export function useIsAdmin() {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [isAdminRole, setIsAdminRole] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      if (!user) {
        setIsAdminRole(false);
        setLoading(false);
        return;
      }

      setLoading(true);
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (cancelled) return;

      setIsAdminRole(Boolean(data && !error));
      setLoading(false);
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const isAdmin = useMemo(() => {
    // Backward-compat fallback until legacy role column is removed.
    return isAdminRole || profile?.role === "admin";
  }, [isAdminRole, profile?.role]);

  return { isAdmin, loading };
}
