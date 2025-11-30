"use client";

import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  XCircleIcon,
  ZapIcon,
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

// PCB Defects Data
const defectsData = [
  {
    name: "Missing Hole",
    count: 45,
    percentage: 18,
    description: "A hole that was not drilled or etched correctly.",
    severity: "High",
    fill: "#3b82f6", // Blue
  },
  {
    name: "Mouse Bite",
    count: 32,
    percentage: 13,
    description: "Small notches or rough edges caused by incomplete routing.",
    severity: "Medium",
    fill: "#10b981", // Green
  },
  {
    name: "Open Circuit",
    count: 58,
    percentage: 23,
    description: "A broken trace or incomplete electrical connection.",
    severity: "Critical",
    fill: "#f97316", // Orange
  },
  {
    name: "Short Circuit",
    count: 41,
    percentage: 16,
    description: "Unintended connection between two conductive paths.",
    severity: "Critical",
    fill: "#ef4444", // Red
  },
  {
    name: "Spur",
    count: 38,
    percentage: 15,
    description: "Thin, unwanted conductive protrusion extending from a trace.",
    severity: "Medium",
    fill: "#8b5cf6", // Purple
  },
  {
    name: "Spurious Copper",
    count: 36,
    percentage: 15,
    description: "Unwanted copper residues left on the PCB surface.",
    severity: "Low",
    fill: "#06b6d4", // Cyan
  },
];

// Sample defect images data
const defectImages = [
  {
    id: 1,
    imageUrl: "/defects/missing-hole-1.jpg",
    defectType: "Missing Hole",
    severity: "High",
    timestamp: "2024-11-30 10:23:45",
    boardId: "PCB-2024-001",
  },
  {
    id: 2,
    imageUrl: "/defects/open-circuit-1.jpg",
    defectType: "Open Circuit",
    severity: "Critical",
    timestamp: "2024-11-30 10:25:12",
    boardId: "PCB-2024-002",
  },
  {
    id: 3,
    imageUrl: "/defects/short-circuit-1.jpg",
    defectType: "Short Circuit",
    severity: "Critical",
    timestamp: "2024-11-30 10:27:33",
    boardId: "PCB-2024-003",
  },
  {
    id: 4,
    imageUrl: "/defects/mouse-bite-1.jpg",
    defectType: "Mouse Bite",
    severity: "Medium",
    timestamp: "2024-11-30 10:30:18",
    boardId: "PCB-2024-004",
  },
  {
    id: 5,
    imageUrl: "/defects/spur-1.jpg",
    defectType: "Spur",
    severity: "Medium",
    timestamp: "2024-11-30 10:32:45",
    boardId: "PCB-2024-005",
  },
  {
    id: 6,
    imageUrl: "/defects/spurious-copper-1.jpg",
    defectType: "Spurious Copper",
    severity: "Low",
    timestamp: "2024-11-30 10:35:22",
    boardId: "PCB-2024-006",
  },
];

const chartConfig = {
  count: {
    label: "Defects",
  },
} satisfies ChartConfig;

const Dashboard = () => {
  const totalDefects = defectsData.reduce((sum, item) => sum + item.count, 0);
  const criticalDefects = defectsData
    .filter((d) => d.severity === "Critical")
    .reduce((sum, d) => sum + d.count, 0);
  const highDefects = defectsData
    .filter((d) => d.severity === "High")
    .reduce((sum, d) => sum + d.count, 0);
  const mediumLowDefects = defectsData
    .filter((d) => d.severity === "Medium" || d.severity === "Low")
    .reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="flex min-h-dvh w-full flex-col">
      <header className="bg-card sticky top-0 z-50 border-b">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-2xl font-bold">PCB Defects Dashboard</h1>
            <p className="text-muted-foreground text-sm">
              Real-time monitoring and analysis
            </p>
          </div>
          <Button>Export Report</Button>
        </div>
      </header>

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
                  +12.5% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Critical Issues
                </CardTitle>
                <Avatar className="size-8.5 rounded-sm">
                  <AvatarFallback className="bg-red-100 text-red-600 rounded-sm">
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
                  <AvatarFallback className="bg-orange-100 text-orange-600 rounded-sm">
                    <ZapIcon className="size-4" />
                  </AvatarFallback>
                </Avatar>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {highDefects}
                </div>
                <p className="text-muted-foreground text-xs">
                  -5% quality improvement
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Medium/Low
                </CardTitle>
                <Avatar className="size-8.5 rounded-sm">
                  <AvatarFallback className="bg-green-100 text-green-600 rounded-sm">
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
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    {defect.description}
                  </p>
                </CardContent>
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
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Defect Detections</CardTitle>
                  <p className="text-muted-foreground text-sm mt-1">
                    Latest PCB boards with detected defects
                  </p>
                </div>
                <Button variant="outline">View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {defectImages.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <div className="relative aspect-video bg-muted">
                      <Image
                        src={item.imageUrl}
                        alt={`${item.defectType} defect`}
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
                            item.severity === "Critical"
                              ? "destructive"
                              : "outline"
                          }
                          className={
                            item.severity === "High"
                              ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                              : item.severity === "Medium"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                              : item.severity === "Low"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : ""
                          }
                        >
                          {item.severity}
                        </Badge>
                      </div>
                    </div>
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm font-semibold">
                        {item.defectType}
                      </CardTitle>
                      <div className="flex flex-col gap-1 text-xs text-muted-foreground mt-2">
                        <div className="flex items-center justify-between">
                          <span>Board ID:</span>
                          <span className="font-mono">{item.boardId}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Detected:</span>
                          <span>{item.timestamp}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardFooter className="p-4 pt-0">
                      <Button variant="outline" size="sm" className="w-full">
                        View Details
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t">
        <div className="text-muted-foreground mx-auto flex size-full max-w-7xl items-center justify-center gap-3 px-4 py-4 sm:px-6">
          <p className="text-sm">
            {`©${new Date().getFullYear()}`} PCB Defects Monitoring System
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
