
/* eslint-disable @next/next/no-img-element */
"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const statCards = [
  { title: "Total Revenue", value: "$84,920", change: "+12.3%" },
  { title: "Active Users", value: "18,245", change: "+4.8%" },
  { title: "Conversion Rate", value: "3.42%", change: "+1.1%" },
  { title: "Refunds", value: "$1,120", change: "-0.6%" },
];

const monthlyData = [
  { month: "Jan", revenue: 12000, users: 4200 },
  { month: "Feb", revenue: 14500, users: 4500 },
  { month: "Mar", revenue: 15800, users: 4800 },
  { month: "Apr", revenue: 17250, users: 5050 },
  { month: "May", revenue: 19020, users: 5300 },
  { month: "Jun", revenue: 21040, users: 5600 },
];

const osData = [
  { os: "Windows", sessions: 5400 },
  { os: "macOS", sessions: 3200 },
  { os: "Linux", sessions: 1400 },
  { os: "iOS", sessions: 2800 },
  { os: "Android", sessions: 4300 },
];

const countryData = [
  { country: "USA", sessions: 6100 },
  { country: "Germany", sessions: 2800 },
  { country: "UK", sessions: 2600 },
  { country: "Canada", sessions: 2100 },
  { country: "Brazil", sessions: 1900 },
];

const stackedMonthly = [
  { month: "Jan", marketing: 3200, product: 2600, support: 1200 },
  { month: "Feb", marketing: 3400, product: 2800, support: 1300 },
  { month: "Mar", marketing: 3600, product: 3000, support: 1400 },
  { month: "Apr", marketing: 3800, product: 3200, support: 1500 },
  { month: "May", marketing: 4100, product: 3400, support: 1600 },
  { month: "Jun", marketing: 4300, product: 3600, support: 1700 },
];

const projects = [
  {
    manager: "Sarah Lee",
    date: "2026-02-02",
    amount: "$24,800",
    status: "In progress",
  },
  {
    manager: "David Chen",
    date: "2026-01-15",
    amount: "$18,450",
    status: "Completed",
  },
  {
    manager: "Alex Johnson",
    date: "2026-01-03",
    amount: "$12,900",
    status: "Pending",
  },
  {
    manager: "Maria Garcia",
    date: "2025-12-22",
    amount: "$31,200",
    status: "Completed",
  },
];

export default function Home() {
  return (
    <div className="space-y-6">
      {/* 1. Stats cards */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card, index) => (
          <Card
            key={card.title}
            className={`flex flex-col ${
              index % 2 === 1 ? "bg-[var(--gradient-blue)] text-white" : ""
            }`}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 items-end justify-between pb-4">
              <div className="text-2xl font-semibold tracking-tight">
                {card.value}
              </div>
              <div
                className={`text-xs font-medium ${
                  card.change.startsWith("-")
                    ? "text-red-500"
                    : "text-emerald-500"
                }`}
              >
                {card.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* 2. Monthly chart */}
      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-3 xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Monthly performance
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 8,
                    border: "1px solid hsl(var(--border))",
                    backgroundColor: "hsl(var(--popover))",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="revenue"
                  name="Revenue"
                  fill="hsl(var(--chart-1))"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="users"
                  name="Active users"
                  fill="hsl(var(--chart-2))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>

      {/* 3. Column charts (OS & Countries) */}
      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Sessions by OS
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={osData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="os" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 8,
                    border: "1px solid hsl(var(--border))",
                    backgroundColor: "hsl(var(--popover))",
                  }}
                />
                <Bar
                  dataKey="sessions"
                  name="Sessions"
                  fill="hsl(var(--chart-3))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Sessions by country
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={countryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="country" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 8,
                    border: "1px solid hsl(var(--border))",
                    backgroundColor: "hsl(var(--popover))",
                  }}
                />
                <Bar
                  dataKey="sessions"
                  name="Sessions"
                  fill="hsl(var(--chart-4))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>

      {/* 4. Stacked bar chart */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Department spend by month
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stackedMonthly} stackOffset="expand">
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis
                  tickFormatter={(value) => `${Math.round(value * 100)}%`}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  formatter={(value: number) => `${Math.round(value * 100)}%`}
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 8,
                    border: "1px solid hsl(var(--border))",
                    backgroundColor: "hsl(var(--popover))",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="marketing"
                  name="Marketing"
                  stackId="a"
                  fill="hsl(var(--chart-1))"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="product"
                  name="Product"
                  stackId="a"
                  fill="hsl(var(--chart-2))"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="support"
                  name="Support"
                  stackId="a"
                  fill="hsl(var(--chart-3))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>

      {/* 5. Projects table */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Manager</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projects.map((project) => (
                    <TableRow key={project.manager + project.date}>
                      <TableCell className="font-medium">
                        {project.manager}
                      </TableCell>
                      <TableCell>{project.date}</TableCell>
                      <TableCell>{project.amount}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            project.status === "Completed"
                              ? "success"
                              : project.status === "Pending"
                                ? "warning"
                                : "secondary"
                          }
                        >
                          {project.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

