"use client";

import { useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext";
import * as React from "react";

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
