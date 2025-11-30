"use server";

export async function chatWithAgent(text: string) {
  try {
    const response = await fetch(
      "https://manually-raising-removed-biotechnology.trycloudflare.com/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify({ text }),
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.error("Chat API error:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to process request",
    };
  }
}

export async function detectPCBDefects(formData: FormData) {
  try {
    const file = formData.get("file") as File;

    if (!file) {
      throw new Error("No file provided");
    }

    // Convert file to buffer for server-side processing
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create new FormData with the buffer
    const uploadFormData = new FormData();
    const blob = new Blob([buffer], { type: file.type });
    uploadFormData.append("file", blob, file.name);

    const response = await fetch(
      "https://blocked-chelsea-span-estimate.trycloudflare.com/detect-image",
      {
        method: "POST",
        headers: {
          accept: "application/json", // เปลี่ยนจาก image/jpeg เป็น application/json
        },
        body: uploadFormData,
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("API error response:", errorText);
      throw new Error(`API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log("Detection result:", data);

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.error("PCB detection error:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to detect PCB defects",
    };
  }
}

export interface DetectionItem {
  main_image_id: string;
  main_image_url: string;
  storage_path: string;
  original_filename: string;
  board_code: string | null;
  note: string;
  timestamp: string; // ISO string
  defects: {
    id: string;
    prediction:
      | "spur"
      | "missing_hole"
      | "open_circuit"
      | "short"
      | "spurious_copper"
      | string;
    confidence: number;
    bbox: { x: number; y: number; w: number; h: number };
    timestamp: string;
  }[];
}

export async function fetchDetections() {
  try {
    const res = await fetch(
      "https://blocked-chelsea-span-estimate.trycloudflare.com/detections",
      {
        method: "GET",
        headers: { accept: "application/json" },
        // Cloudflare endpoint is public; revalidate to avoid stale data
        next: { revalidate: 10 },
      }
    );

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Detections API error: ${res.status} - ${text}`);
    }

    const json = (await res.json()) as { items: DetectionItem[] };
    return { success: true, data: json.items };
  } catch (error) {
    console.error("fetchDetections error:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to fetch detections",
    };
  }
}
