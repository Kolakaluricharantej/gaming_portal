"use client";

import { useEffect, useState } from "react";
import { getMyProfile } from "../services/user";

export default function useUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await getMyProfile();
        setUser(data);
      } catch (error) {
        console.log("User loading error:", error.message);
      }

      setLoading(false);
    }

    loadUser();
  }, []);

  return {
    user,
    loading,
  };
}