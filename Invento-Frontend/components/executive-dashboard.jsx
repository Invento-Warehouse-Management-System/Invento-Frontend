"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Line,
  LineChart,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  DollarSign,
  Package,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  ShoppingCart,
  Warehouse,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Download,
  Plus,
  Filter,
  Bell,
  Eye,
  EyeOff,
  Calendar,
  Target,
  Zap,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/hooks/use-auth"

// Sample data - replace with real API calls
const DASHBOARD_DATA = {
  kpis: {
    totalStockValue: 2580000,
    lowStockCount: 12,
    pendingTransfers: 8,
    recentSales: 145000,
    totalProducts: 1247,
    activeCustomers: 342,
    monthlyGrowth: 8.5,
    inventoryTurnover: 4.2,
  },
  trends: {
    stockValue: [
      { date: "2024-01-01", value: 2100000, target: 2200000 },
      { date: "2024-01-02", value: 2150000, target: 2200000 },
      { date: "2024-01-03", value: 2200000, target: 2200000 },
      { date: "2024-01-04", value: 2250000, target: 2200000 },
      { date: "2024-01-05", value: 2300000, target: 2200000 },
      { date: "2024-01-06", value: 2350000, target: 2200000 },
      { date: "2024-01-07", value: 2580000, target: 2200000 },
    ],
    sales: [
      { date: "2024-01-01", sales: 45000, orders: 23 },
      { date: "2024-01-02", sales: 52000, orders: 28 },
      { date: "2024-01-03", sales: 48000, orders: 25 },
      { date: "2024-01-04", sales: 61000, orders: 32 },
      { date: "2024-01-05", sales: 55000, orders: 29 },
      { date: "2024-01-06", sales: 67000, orders: 35 },
      { date: "2024-01-07", sales: 145000, orders: 78 },
    ],
    categories: [
      { name: "Tea & Beverages", value: 45, color: "#3B82F6" },
      { name: "Spices", value: 25, color: "#10B981" },
      { name: "Nuts & Seeds", value: 15, color: "#F59E0B" },
      { name: "Coconut Products", value: 10, color: "#EF4444" },
      { name: "Other", value: 5, color: "#8B5CF6" },
    ],
  },
  alerts: [
    {
      id: 1,
      type: "warning",
      title: "Low Stock Alert",
      message: "Ceylon Black Tea Premium (SKU: TEA-CBT-001) is below minimum stock level",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      priority: "high",
      action: "Reorder",
    },
    {
      id: 2,
      type: "info",
      title: "Transfer Approved",
      message: "Stock transfer TRF-2024-015 from Colombo to Kandy has been approved",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      priority: "medium",
      action: "View",
    },
    {
      id: 3,
      type: "success",
      title: "Monthly Target Achieved",
      message: "Sales target for January 2024 has been exceeded by 15%",
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      priority: "low",
      action: "Celebrate",
    },
  ],
  recentActivity: [
    {
      id: 1,
      type: "sale",
      description: "New sale recorded - Order #SO-2024-089",
      amount: 12500,
      timestamp: new Date(Date.now() - 2 * 60 * 1000),
    },
    {
      id: 2,
      type: "transfer",
      description: "Stock transfer completed - TRF-2024-014",
      amount: null,
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
    },
    {
      id: 3,
      type: "restock",
      description: "Inventory restocked - 500 units of Cinnamon Sticks",
      amount: 45000,
      timestamp: new Date(Date.now() - 25 * 60 * 1000),
    },
  ],
}

const KPICard = ({ title, value, change, trend, icon: Icon, color, onClick, format = "number" }) => {
  const formatValue = (val) => {
    if (format === "currency") {
      return new Intl.NumberFormat("en-LK", {
        style: "currency",
        currency: "LKR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(val)
    }
    if (format === "percentage") {
      return `${val.toFixed(1)}%`
    }
    return val.toLocaleString()
  }

  const isPositive = change >= 0
  const TrendIcon = isPositive ? TrendingUp : TrendingDown

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className="cursor-pointer hover:shadow-lg transition-all duration-200" onClick={onClick}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-600">{title}</p>
              <p className="text-2xl font-bold text-slate-900">{formatValue(value)}</p>
              <div className="flex items-center space-x-2">
                <TrendIcon className={`h-4 w-4 ${isPositive ? "text-green-600" : "text-red-600"}`} />
                <span className={`text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
                  {Math.abs(change).toFixed(1)}%
                </span>
                <span className="text-sm text-slate-500">vs last month</span>
              </div>
            </div>
            <div className={`p-3 rounded-full bg-gradient-to-r ${color}`}>
              <Icon className="h-6 w-6 text-white" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

const MiniChart = ({ data, type = "line", color = "#3B82F6", height = 60 }) => {
  const ChartComponent = type === "area" ? AreaChart : LineChart

  return (
    <div className="h-16">
      <ResponsiveContainer width="100%" height={height}>
        <ChartComponent data={data}>
          {type === "area" ? (
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              fill={color}
              fillOpacity={0.2}
              strokeWidth={2}
            />
          ) : (
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={false}
            />
          )}
        </ChartComponent>
      </ResponsiveContainer>
    </div>
  )
}

const AlertCard = ({ alert }) => {
  const getAlertIcon = () => {
    switch (alert.type) {
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "info":
        return <Bell className="h-5 w-5 text-blue-600" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      default:
        return <Bell className="h-5 w-5 text-slate-600" />
    }
  }

  const getAlertColor = () => {
    switch (alert.type) {
      case "warning":
        return "bg-yellow-50 border-yellow-200"
      case "info":
        return "bg-blue-50 border-blue-200"
      case "success":
        return "bg-green-50 border-green-200"
      default:
        return "bg-slate-50 border-slate-200"
    }
  }

  const formatTime = (timestamp) => {
    const now = new Date()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(minutes / 60)
    
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return timestamp.toLocaleDateString()
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`${getAlertColor()} border transition-all duration-200 hover:shadow-md`}>
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            {getAlertIcon()}
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-slate-900">{alert.title}</h4>
                <span className="text-xs text-slate-500">{formatTime(alert.timestamp)}</span>
              </div>
              <p className="text-sm text-slate-600">{alert.message}</p>
              <div className="flex items-center justify-between mt-2">
                <Badge variant="outline" className="text-xs">
                  {alert.priority} priority
                </Badge>
                <Button variant="ghost" size="sm" className="text-xs">
                  {alert.action}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

const QuickActionButton = ({ icon: Icon, label, onClick, variant = "default" }) => {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Button
        variant={variant}
        className="w-full justify-start space-x-2"
        onClick={onClick}
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </Button>
    </motion.div>
  )
}

export function ExecutiveDashboard() {
  const { user, hasPermission } = useAuth()
  const [timeRange, setTimeRange] = useState("7d")
  const [selectedWarehouse, setSelectedWarehouse] = useState("all")
  const [viewMode, setViewMode] = useState("executive") // executive | operational
  const [isLoading, setIsLoading] = useState(false)
  const [expandedKPI, setExpandedKPI] = useState(null)

  const isExecutive = user?.role === "executive" || user?.role === "admin"
  const isOperations = user?.role === "operations" || user?.role === "manager"

  const kpis = useMemo(() => {
    const baseKPIs = [
      {
        title: "Total Stock Value",
        value: DASHBOARD_DATA.kpis.totalStockValue,
        change: DASHBOARD_DATA.kpis.monthlyGrowth,
        trend: DASHBOARD_DATA.trends.stockValue,
        icon: DollarSign,
        color: "from-blue-500 to-cyan-500",
        format: "currency",
        onClick: () => setExpandedKPI("stock-value"),
      },
      {
        title: "Low Stock Items",
        value: DASHBOARD_DATA.kpis.lowStockCount,
        change: -15.2,
        trend: DASHBOARD_DATA.trends.stockValue,
        icon: AlertTriangle,
        color: "from-yellow-500 to-orange-500",
        onClick: () => setExpandedKPI("low-stock"),
      },
      {
        title: "Pending Transfers",
        value: DASHBOARD_DATA.kpis.pendingTransfers,
        change: 12.5,
        trend: DASHBOARD_DATA.trends.stockValue,
        icon: Clock,
        color: "from-purple-500 to-pink-500",
        onClick: () => setExpandedKPI("transfers"),
      },
      {
        title: "Recent Sales (7d)",
        value: DASHBOARD_DATA.kpis.recentSales,
        change: 23.8,
        trend: DASHBOARD_DATA.trends.sales,
        icon: TrendingUp,
        color: "from-green-500 to-emerald-500",
        format: "currency",
        onClick: () => setExpandedKPI("sales"),
      },
    ]

    if (isExecutive) {
      baseKPIs.push(
        {
          title: "Inventory Turnover",
          value: DASHBOARD_DATA.kpis.inventoryTurnover,
          change: 5.2,
          trend: DASHBOARD_DATA.trends.stockValue,
          icon: Target,
          color: "from-indigo-500 to-purple-500",
          format: "number",
          onClick: () => setExpandedKPI("turnover"),
        },
        {
          title: "Active Customers",
          value: DASHBOARD_DATA.kpis.activeCustomers,
          change: 8.1,
          trend: DASHBOARD_DATA.trends.stockValue,
          icon: Users,
          color: "from-pink-500 to-rose-500",
          onClick: () => setExpandedKPI("customers"),
        }
      )
    }

    return baseKPIs
  }, [isExecutive])

  const handleRefresh = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsLoading(false)
  }

  const handleQuickAction = (action) => {
    console.log(`Quick action: ${action}`)
    // Implement quick actions
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {viewMode === "executive" ? "Executive Dashboard" : "Operations Dashboard"}
          </h1>
          <p className="text-slate-600">
            {viewMode === "executive" 
              ? "High-level overview of business performance and key metrics"
              : "Operational metrics and day-to-day inventory management"
            }
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          
          <Button onClick={handleRefresh} disabled={isLoading} variant="outline">
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* View Mode Toggle */}
      {(isExecutive || isOperations) && (
        <div className="flex items-center space-x-4">
          <Label htmlFor="view-mode">Dashboard View:</Label>
          <div className="flex items-center space-x-2">
            <Switch
              id="view-mode"
              checked={viewMode === "operational"}
              onCheckedChange={(checked) => setViewMode(checked ? "operational" : "executive")}
            />
            <Label htmlFor="view-mode">
              {viewMode === "executive" ? "Executive View" : "Operations View"}
            </Label>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sales Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Sales Performance
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">7 days</Badge>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
              <CardDescription>
                Daily sales and order trends over the selected period
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={DASHBOARD_DATA.trends.sales}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stackId="1"
                    stroke="#3B82F6"
                    fill="#3B82F6"
                    fillOpacity={0.6}
                    name="Sales (LKR)"
                  />
                  <Area
                    type="monotone"
                    dataKey="orders"
                    stackId="2"
                    stroke="#10B981"
                    fill="#10B981"
                    fillOpacity={0.6}
                    name="Orders"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Inventory by Category</CardTitle>
              <CardDescription>Distribution of stock value across product categories</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={DASHBOARD_DATA.trends.categories}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {DASHBOARD_DATA.trends.categories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <QuickActionButton
                icon={Plus}
                label="Add Product"
                onClick={() => handleQuickAction("add-product")}
              />
              <QuickActionButton
                icon={Package}
                label="New Transfer"
                onClick={() => handleQuickAction("new-transfer")}
              />
              <QuickActionButton
                icon={Download}
                label="Export Data"
                onClick={() => handleQuickAction("export")}
                variant="outline"
              />
              <QuickActionButton
                icon={Filter}
                label="Advanced Filters"
                onClick={() => handleQuickAction("filters")}
                variant="outline"
              />
            </CardContent>
          </Card>

          {/* Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Active Alerts
                <Badge variant="destructive">{DASHBOARD_DATA.alerts.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {DASHBOARD_DATA.alerts.map((alert) => (
                    <AlertCard key={alert.id} alert={alert} />
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-48">
                <div className="space-y-4">
                  {DASHBOARD_DATA.recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className="p-1 rounded-full bg-slate-100">
                        {activity.type === "sale" && <ShoppingCart className="h-4 w-4 text-green-600" />}
                        {activity.type === "transfer" && <Package className="h-4 w-4 text-blue-600" />}
                        {activity.type === "restock" && <TrendingUp className="h-4 w-4 text-purple-600" />}
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium text-slate-900">{activity.description}</p>
                        <p className="text-xs text-slate-500">
                          {new Date(activity.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                      {activity.amount && (
                        <Badge variant="outline" className="text-xs">
                          LKR {activity.amount.toLocaleString()}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
