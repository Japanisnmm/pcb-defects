"use client";

import * as React from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import Image from "next/image";

type ResponsiveProviderProps = {
  children: React.ReactNode;
  message?: string;
  gifUrl?: string;
};

export function ResponsiveProvider({
  children,
  message = "This screen size is not supported. Please use a desktop.",
  gifUrl = "/phone.gif",
}: ResponsiveProviderProps) {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-900 p-6"
        aria-label="Unsupported on mobile"
      >
        <Image
          src={gifUrl}
          width={200}
          height={200}
          alt="Unsupported on mobile animation"
          className="object-contain mb-4"
        />
        <h2 className="text-base font-semibold">Not supported on mobile</h2>
        <p className="text-sm text-gray-600 mt-1">{message}</p>
      </div>
    );
  }

  return <>{children}</>;
}
