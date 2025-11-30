"use client";
import { useState } from "react";
import { FileUpload } from "@/components/ui/file-upload";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/moving-border";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { detectPCBDefects } from "@/app/actions";
import { Loader2, X } from "lucide-react";

// Type definitions for detection result
interface BoundingBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface CropResult {
  id: string;
  crop_storage_path: string;
  crop_public_url: string;
  width: number;
  height: number;
  prediction: string;
  confidence: number;
  bbox: BoundingBox;
}

interface MainImage {
  id: string;
  storage_path: string;
  public_url: string;
  width: number;
  height: number;
  original_filename: string;
  board_code: string | null;
  note: string;
}

interface DetectionResult {
  main_image: MainImage;
  crops: CropResult[];
}

// Example PCB images - วางไฟล์ใน /public/example-image/
const sampleImages = [
  {
    id: 1,
    url: "/example-image/01_missing_hole_01.jpg",
    name: "pcb-sample-1.jpg",
    title: "Missing Hole",
  },
  {
    id: 2,
    url: "/example-image/01_mouse_bite_01.jpg",
    name: "pcb-sample-2.jpg",
    title: "Mouse Bite",
  },
  {
    id: 3,
    url: "/example-image/01_open_circuit_01.jpg",
    name: "pcb-sample-3.jpg",
    title: "Open Circuit",
  },
  {
    id: 4,
    url: "/example-image/01_short_01.jpg",
    name: "pcb-sample-4.jpg",
    title: "Short Circuit",
  },
  {
    id: 5,
    url: "/example-image/01_spur_01.jpg",
    name: "pcb-sample-5.jpg",
    title: "Spur",
  },
  {
    id: 6,
    url: "/example-image/04_spurious_copper_01.jpg",
    name: "pcb-sample-6.jpg",
    title: "Spurious Copper",
  },
];

export function ImageUpload() {
  const [files, setFiles] = useState<File[]>([]);
  const [isDraggingFromSample, setIsDraggingFromSample] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [detectionResult, setDetectionResult] =
    useState<DetectionResult | null>(null);
  const [error, setError] = useState<string>("");
  const [showResultModal, setShowResultModal] = useState(false);

  const handleFileUpload = (uploadedFiles: File[]) => {
    setFiles(uploadedFiles);
    setDetectionResult(null);
    setError("");
    setShowResultModal(false);
  };

  // Convert image URL to File object
  const urlToFile = async (url: string, filename: string): Promise<File> => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new File([blob], filename, { type: blob.type || "image/jpeg" });
  };

  // Handle drag start from sample images
  const handleSampleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    sample: (typeof sampleImages)[0]
  ) => {
    e.dataTransfer.effectAllowed = "copy";
    e.dataTransfer.setData("application/json", JSON.stringify(sample));
    setIsDraggingFromSample(true);
  };

  // Handle drag end
  const handleSampleDragEnd = () => {
    setIsDraggingFromSample(false);
  };

  // Handle click on sample image
  const handleSampleClick = async (sample: (typeof sampleImages)[0]) => {
    try {
      const file = await urlToFile(sample.url, sample.name);
      setFiles([file]);
      setDetectionResult(null);
      setError("");
      setShowResultModal(false);
    } catch (error) {
      console.error("Error loading sample image:", error);
    }
  };

  // Handle drop
  const handleCustomDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const data = e.dataTransfer.getData("application/json");
    if (data) {
      try {
        const sample = JSON.parse(data);
        const file = await urlToFile(sample.url, sample.name);
        setFiles([file]);
        setDetectionResult(null);
        setError("");
        setShowResultModal(false);
      } catch (error) {
        console.error("Error processing dropped image:", error);
      }
    }
    setIsDraggingFromSample(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.currentTarget === e.target) {
      setIsDraggingFromSample(false);
    }
  };

  // Handle submit
  const handleSubmit = async () => {
    if (files.length === 0) return;

    setIsSubmitting(true);
    setError("");
    setDetectionResult(null);

    try {
      const formData = new FormData();
      formData.append("file", files[0]);

      const result = await detectPCBDefects(formData);

      if (result.success && result.data) {
        setDetectionResult(result.data as DetectionResult);
        setShowResultModal(true);
      } else {
        setError(result.error || "Failed to detect defects");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  console.log(files);

  return (
    <div className="space-y-6 w-full">
      {/* Upload Area */}
      <div
        className={`w-full max-w-4xl mx-auto min-h-96 border-2 border-dashed bg-white dark:bg-black rounded-lg transition-all ${
          isDraggingFromSample
            ? "border-primary bg-primary/5 scale-[1.02]"
            : "border-neutral-200 dark:border-neutral-800"
        }`}
        onDrop={handleCustomDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {files.length > 0 ? (
          <div className="p-6 flex flex-col items-center justify-center min-h-96">
            <div className="relative w-full max-w-2xl mx-auto rounded-lg overflow-hidden border shadow-md">
              <Image
                src={URL.createObjectURL(files[0])}
                alt="Uploaded PCB"
                width={800}
                height={600}
                className="w-full h-auto object-contain bg-white"
                style={{ maxHeight: "70vh" }}
              />
            </div>
            <div className="mt-6 text-center space-y-3">
              <p className="text-sm text-muted-foreground font-medium">
                {files[0].name}
              </p>
              <div className="flex items-center justify-center gap-4 pt-2">
                <Button
                  borderRadius="1.75rem"
                  onClick={() => {
                    setFiles([]);
                    setDetectionResult(null);
                    setError("");
                    setShowResultModal(false);
                  }}
                  containerClassName="h-11 w-32"
                  borderClassName="bg-[radial-gradient(#ef4444_40%,transparent_60%)]"
                  className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800 text-sm font-medium"
                  disabled={isSubmitting}
                >
                  Reset
                </Button>
                <Button
                  borderRadius="1.75rem"
                  onClick={handleSubmit}
                  containerClassName="h-11 w-32"
                  borderClassName="bg-[radial-gradient(#10b981_40%,transparent_60%)]"
                  className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800 text-sm font-medium"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Submit"
                  )}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <FileUpload disableClick={true} onChange={handleFileUpload} />
        )}
      </div>

      {/* Error Display */}
      {error && (
        <Card className="w-full max-w-4xl mx-auto border-red-200 dark:border-red-800">
          <CardContent className="pt-6">
            <p className="text-red-600 dark:text-red-400 text-center">
              {error}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Result Modal/Popup */}
      {showResultModal && detectionResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-white dark:bg-neutral-950 rounded-lg shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setShowResultModal(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6 p-6">
              {/* Main Image Display */}
              <Card>
                <CardHeader>
                  <CardTitle>Analyzed PCB Image</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative w-full rounded-lg overflow-hidden border">
                    <Image
                      src={detectionResult.main_image.public_url}
                      alt={detectionResult.main_image.original_filename}
                      width={detectionResult.main_image.width}
                      height={detectionResult.main_image.height}
                      className="w-full h-auto object-contain bg-neutral-50 dark:bg-neutral-900"
                      style={{ maxHeight: "600px" }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <p className="text-muted-foreground">Filename:</p>
                    <p className="font-medium truncate">
                      {detectionResult.main_image.original_filename}
                    </p>
                    <p className="text-muted-foreground">Dimensions:</p>
                    <p className="font-medium">
                      {detectionResult.main_image.width} ×{" "}
                      {detectionResult.main_image.height}
                    </p>
                    <p className="text-muted-foreground">Image ID:</p>
                    <p className="font-mono text-xs">
                      {detectionResult.main_image.id}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Detected Defects */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Detected Defects</span>
                    <span className="text-sm font-normal text-muted-foreground">
                      {detectionResult.crops.length} defect(s) found
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {detectionResult.crops.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {detectionResult.crops.map((crop, index) => (
                        <Card key={crop.id} className="overflow-hidden">
                          <CardContent className="p-0">
                            <div className="relative aspect-square bg-neutral-100 dark:bg-neutral-800">
                              <Image
                                src={crop.crop_public_url}
                                alt={crop.prediction}
                                fill
                                className="object-contain p-2"
                              />
                            </div>
                            <div className="p-4 space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold capitalize">
                                  {crop.prediction.replace(/_/g, " ")}
                                </span>
                                <span className="text-xs px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
                                  #{index + 1}
                                </span>
                              </div>
                              <div className="space-y-1 text-xs text-muted-foreground">
                                <div className="flex justify-between">
                                  <span>Confidence:</span>
                                  <span className="font-medium text-foreground">
                                    {(crop.confidence * 100).toFixed(1)}%
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Position:</span>
                                  <span className="font-mono">
                                    ({crop.bbox.x}, {crop.bbox.y})
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Size:</span>
                                  <span className="font-mono">
                                    {crop.bbox.w} × {crop.bbox.h}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p className="text-lg font-medium">No defects detected</p>
                      <p className="text-sm mt-1">
                        This PCB appears to be defect-free
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* Sample Images with Carousel */}
      <Card className="w-full max-w-[728px] mx-auto border-none">
        <CardHeader className="text-center">
          <CardTitle className="text-[20px]">
            Example PCB Defects Images
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Click on an image or drag it to the upload area
          </p>
        </CardHeader>
        <CardContent className="px-16">
          <Carousel
            opts={{
              align: "start",
              loop: true,
              watchDrag: false,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-3">
              {sampleImages.map((sample, index) => (
                <CarouselItem
                  key={sample.id}
                  className="pl-3 md:basis-1/3 lg:basis-1/4"
                >
                  <div
                    draggable={true}
                    onDragStart={(e) => handleSampleDragStart(e, sample)}
                    onDragEnd={handleSampleDragEnd}
                    onMouseEnter={() => setHovered(index)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => handleSampleClick(sample)}
                    className={cn(
                      "rounded-lg relative bg-gray-100 overflow-hidden h-20 w-full transition-all duration-300 ease-out cursor-pointer select-none",
                      hovered !== null &&
                        hovered !== index &&
                        "blur-sm scale-[0.98]"
                    )}
                  >
                    <Image
                      src={sample.url}
                      alt={sample.title}
                      fill
                      className="object-cover absolute inset-0 pointer-events-none select-none"
                      draggable={false}
                      onError={(e) => {
                        e.currentTarget.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect width='300' height='200' fill='%2310b981'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='white'%3EPCB ${sample.id}%3C/text%3E%3C/svg%3E`;
                      }}
                    />
                    <div
                      className={cn(
                        "absolute inset-0 bg-black/50 flex items-end py-4 px-3 transition-opacity duration-300 pointer-events-none",
                        hovered === index ? "opacity-100" : "opacity-0"
                      )}
                    >
                      <div>
                        <div className="text-base text-[16px] font-medium bg-clip-text text-transparent bg-linear-to-b from-neutral-50 to-neutral-200">
                          {sample.title}
                        </div>
                        <p className="text-white/80 text-xs mt-0.5">
                          Click or drag to use
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-12" />
            <CarouselNext className="-right-12" />
          </Carousel>
        </CardContent>
      </Card>
    </div>
  );
}
