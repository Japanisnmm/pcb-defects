"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  XCircleIcon,
  ZapIcon,
  DownloadIcon,
  ExternalLinkIcon,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Label,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import Image from "next/image";
import { fetchDetections, type DetectionItem } from "@/app/actions";

const chartConfig = {
  count: {
    label: "Defects",
  },
} satisfies ChartConfig;

const defectColors: Record<string, string> = {
  missing_hole: "#3b82f6",
  mouse_bite: "#10b981",
  open_circuit: "#f97316",
  short: "#ef4444",
  spur: "#8b5cf6",
  spurious_copper: "#06b6d4",
};

const defectSeverity: Record<string, string> = {
  missing_hole: "High",
  mouse_bite: "Medium",
  open_circuit: "Critical",
  short: "Critical",
  spur: "Medium",
  spurious_copper: "Low",
};

const Dashboard = () => {
  const [detections, setDetections] = useState<DetectionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDetection, setSelectedDetection] =
    useState<DetectionItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    loadDetections();
  }, []);

  const loadDetections = async () => {
    setLoading(true);
    const result = await fetchDetections();
    if (result.success) {
      setDetections(result.data || []);
    }
    setLoading(false);
  };

  // Calculate statistics
  const defectTypeCount: Record<string, number> = {};
  let totalDefects = 0;

  detections.forEach((detection) => {
    detection.defects.forEach((defect) => {
      const type = defect.prediction;
      defectTypeCount[type] = (defectTypeCount[type] || 0) + 1;
      totalDefects++;
    });
  });

  const defectsData = Object.entries(defectTypeCount).map(([name, count]) => ({
    name: name.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
    count,
    percentage: Math.round((count / totalDefects) * 100),
    severity: defectSeverity[name] || "Medium",
    fill: defectColors[name] || "#64748b",
  }));

  const criticalDefects = defectsData
    .filter((d) => d.severity === "Critical")
    .reduce((sum, d) => sum + d.count, 0);

  const highDefects = defectsData
    .filter((d) => d.severity === "High")
    .reduce((sum, d) => sum + d.count, 0);

  const mediumLowDefects = defectsData
    .filter((d) => d.severity === "Medium" || d.severity === "Low")
    .reduce((sum, d) => sum + d.count, 0);

  // Get all detections with defects
  const detectionsWithDefects = detections.filter((d) => d.defects.length > 0);
  const displayedDetections = showAll
    ? detectionsWithDefects
    : detectionsWithDefects.slice(0, 6);

  if (loading) {
    return (
      <div className="flex min-h-dvh w-full items-center justify-center">
        <div className="text-center">
          <div className="mx-auto size-16 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-4 text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh w-full flex-col pb-24">
      <main className="mx-auto size-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        <div className="grid gap-6">
          {/* Statistics Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Defects
                </CardTitle>
                <Avatar className="size-8.5 rounded-sm">
                  <AvatarFallback className="bg-primary/10 text-primary rounded-sm">
                    <AlertTriangleIcon className="size-4" />
                  </AvatarFallback>
                </Avatar>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalDefects}</div>
                <p className="text-muted-foreground text-xs">
                  Across {detections.length} PCB boards
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Critical Issues
                </CardTitle>
                <Avatar className="size-8.5 rounded-sm">
                  <AvatarFallback className="bg-red-100 text-red-600 rounded-sm dark:bg-red-900/20">
                    <XCircleIcon className="size-4" />
                  </AvatarFallback>
                </Avatar>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {criticalDefects}
                </div>
                <p className="text-muted-foreground text-xs">
                  Requires immediate attention
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  High Priority
                </CardTitle>
                <Avatar className="size-8.5 rounded-sm">
                  <AvatarFallback className="bg-orange-100 text-orange-600 rounded-sm dark:bg-orange-900/20">
                    <ZapIcon className="size-4" />
                  </AvatarFallback>
                </Avatar>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {highDefects}
                </div>
                <p className="text-muted-foreground text-xs">
                  Need attention soon
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Medium/Low
                </CardTitle>
                <Avatar className="size-8.5 rounded-sm">
                  <AvatarFallback className="bg-green-100 text-green-600 rounded-sm dark:bg-green-900/20">
                    <CheckCircle2Icon className="size-4" />
                  </AvatarFallback>
                </Avatar>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {mediumLowDefects}
                </div>
                <p className="text-muted-foreground text-xs">
                  Manageable issues
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Bar Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Defects Distribution</CardTitle>
                <p className="text-muted-foreground text-sm">
                  Count of each defect type detected
                </p>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig}>
                  <BarChart
                    accessibilityLayer
                    data={defectsData}
                    margin={{
                      top: 20,
                      right: 20,
                      bottom: 20,
                      left: 20,
                    }}
                  >
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="name"
                      tickLine={false}
                      tickMargin={10}
                      axisLine={false}
                      tickFormatter={(value) => value.slice(0, 8)}
                    />
                    <YAxis tickLine={false} tickMargin={10} axisLine={false} />
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent hideLabel />}
                    />
                    <Bar dataKey="count" radius={8}>
                      {defectsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Percentage Breakdown</CardTitle>
                <p className="text-muted-foreground text-sm">
                  Distribution by defect type
                </p>
              </CardHeader>
              <CardContent className="flex-1 pb-0">
                <ChartContainer
                  config={chartConfig}
                  className="mx-auto aspect-square max-h-[350px]"
                >
                  <PieChart>
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent hideLabel />}
                    />
                    <Pie
                      data={defectsData}
                      dataKey="count"
                      nameKey="name"
                      innerRadius={60}
                      strokeWidth={5}
                    >
                      <Label
                        content={({ viewBox }) => {
                          if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                            return (
                              <text
                                x={viewBox.cx}
                                y={viewBox.cy}
                                textAnchor="middle"
                                dominantBaseline="middle"
                              >
                                <tspan
                                  x={viewBox.cx}
                                  y={viewBox.cy}
                                  className="fill-foreground text-3xl font-bold"
                                >
                                  {totalDefects.toLocaleString()}
                                </tspan>
                                <tspan
                                  x={viewBox.cx}
                                  y={(viewBox.cy || 0) + 24}
                                  className="fill-muted-foreground"
                                >
                                  Total Defects
                                </tspan>
                              </text>
                            );
                          }
                        }}
                      />
                    </Pie>
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Defects Details Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {defectsData.map((defect, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{defect.name}</CardTitle>
                    <Badge
                      variant={
                        defect.severity === "Critical"
                          ? "destructive"
                          : "outline"
                      }
                      className={
                        defect.severity === "High"
                          ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                          : defect.severity === "Medium"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                          : defect.severity === "Low"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : ""
                      }
                    >
                      {defect.severity}
                    </Badge>
                  </div>
                </CardHeader>
                <CardFooter className="flex justify-between">
                  <div className="flex flex-col">
                    <span className="text-muted-foreground text-xs">Count</span>
                    <span className="text-2xl font-bold">{defect.count}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-muted-foreground text-xs">
                      Percentage
                    </span>
                    <span className="text-2xl font-bold">
                      {defect.percentage}%
                    </span>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Defect Images Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <CardTitle>Recent Defect Detections</CardTitle>
                  <p className="text-muted-foreground text-sm mt-1">
                    Showing {displayedDetections.length} of{" "}
                    {detectionsWithDefects.length} detections
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => loadDetections()}
                  >
                    Refresh
                  </Button>
                  <Button size="sm">
                    <DownloadIcon className="size-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {displayedDetections.length === 0 ? (
                <div className="text-center py-12">
                  <AlertTriangleIcon className="mx-auto size-12 text-muted-foreground" />
                  <p className="mt-4 text-muted-foreground">
                    No detections found
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {displayedDetections.map((detection) => {
                      const mainDefect = detection.defects[0];
                      const defectType = mainDefect.prediction
                        .replace(/_/g, " ")
                        .replace(/\b\w/g, (l) => l.toUpperCase());
                      const severity =
                        defectSeverity[mainDefect.prediction] || "Medium";

                      return (
                        <Card
                          key={detection.main_image_id}
                          className="overflow-hidden"
                        >
                          <div className="relative aspect-video bg-muted">
                            <Image
                              src={detection.main_image_url}
                              alt={`${defectType} defect`}
                              fill
                              className="object-cover"
                              onError={(e) => {
                                e.currentTarget.src =
                                  "https://placehold.co/600x400/e2e8f0/64748b?text=PCB+Defect";
                              }}
                            />
                            <div className="absolute top-2 right-2">
                              <Badge
                                variant={
                                  severity === "Critical"
                                    ? "destructive"
                                    : "outline"
                                }
                                className={
                                  severity === "High"
                                    ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                                    : severity === "Medium"
                                    ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                    : severity === "Low"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                    : ""
                                }
                              >
                                {severity}
                              </Badge>
                            </div>
                            <div className="absolute bottom-2 left-2">
                              <Badge variant="secondary">
                                {detection.defects.length} defect
                                {detection.defects.length > 1 ? "s" : ""}
                              </Badge>
                            </div>
                          </div>
                          <CardHeader className="p-4">
                            <CardTitle className="text-sm font-semibold">
                              {defectType}
                            </CardTitle>
                            <div className="flex flex-col gap-1 text-xs text-muted-foreground mt-2">
                              <div className="flex items-center justify-between">
                                <span>Board Code:</span>
                                <span className="font-mono">
                                  {detection.board_code || "N/A"}
                                </span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span>Detected:</span>
                                <span>
                                  {new Date(
                                    detection.timestamp
                                  ).toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </CardHeader>
                          <CardFooter className="p-4 pt-0">
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full"
                              onClick={() => setSelectedDetection(detection)}
                            >
                              <ExternalLinkIcon className="size-4 mr-2" />
                              View Details
                            </Button>
                          </CardFooter>
                        </Card>
                      );
                    })}
                  </div>

                  {/* Show More/Less Button */}
                  {detectionsWithDefects.length > 6 && (
                    <div className="mt-6 text-center">
                      <Button
                        variant="outline"
                        onClick={() => setShowAll(!showAll)}
                      >
                        {showAll
                          ? "Show Less"
                          : `Show All (${detectionsWithDefects.length})`}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Detail Dialog */}
      <Dialog
        open={!!selectedDetection}
        onOpenChange={() => setSelectedDetection(null)}
      >
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-white dark:bg-gray-950">
          <DialogHeader>
            <DialogTitle>Detection Details</DialogTitle>
            <DialogDescription>
              Board Code: {selectedDetection?.board_code || "N/A"}
            </DialogDescription>
          </DialogHeader>
          {selectedDetection && (
            <div className="space-y-4">
              <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                <Image
                  src={selectedDetection.main_image_url}
                  alt="PCB Detection"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Filename:</span>
                  <p className="font-medium">
                    {selectedDetection.original_filename}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Timestamp:</span>
                  <p className="font-medium">
                    {new Date(selectedDetection.timestamp).toLocaleString()}
                  </p>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">Note:</span>
                  <p className="font-medium">
                    {selectedDetection.note || "No notes"}
                  </p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">
                  Detected Defects ({selectedDetection.defects.length})
                </h4>
                <div className="space-y-2">
                  {selectedDetection.defects.map((defect) => (
                    <Card key={defect.id} className="bg-white dark:bg-gray-900">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">
                            {defect.prediction
                              .replace(/_/g, " ")
                              .replace(/\b\w/g, (l) => l.toUpperCase())}
                          </span>
                          <Badge
                            variant={
                              defectSeverity[defect.prediction] === "Critical"
                                ? "destructive"
                                : "outline"
                            }
                          >
                            {defectSeverity[defect.prediction] || "Medium"}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                          <div>
                            Confidence: {(defect.confidence * 100).toFixed(2)}%
                          </div>
                          <div>
                            Position: ({defect.bbox.x}, {defect.bbox.y})
                          </div>
                          <div>
                            Size: {defect.bbox.w} × {defect.bbox.h}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
