"use client";

import { useEffect } from "react";
import { startImageQueue } from "@/lib/imageQueue";

// Starts the picture queue once, for the whole visit (lib/imageQueue.ts).
export default function ImageQueue() {
  useEffect(() => startImageQueue(), []);
  return null;
}
