"use client";

import { ImageUpload } from "./components/ImageUpload";

export default function PCBPage() {
  return (
    <div className="flex flex-col min-h-screen w-full pb-24">
      <div className="grow flex items-center justify-center p-6">
        <ImageUpload />
      </div>
    </div>
  );
}
