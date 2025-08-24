import { TrendingUp, TrendingDown, Target } from "lucide-react"

const metrics = [
  {
    title: "Total Earning",
    value: "$2,235.25",
    change: "+3.25%",
    trend: "up",
    icon: TrendingUp,
    color: "text-chart-3",
  },
  {
    title: "Total Spending",
    value: "$1,928.62",
    change: "-5.82%",
    trend: "down",
    icon: TrendingDown,
    color: "text-destructive",
  },
  {
    title: "Spending Goals",
    value: "$5,023.83",
    change: "+8.23%",
    trend: "up",
    icon: Target,
    color: "text-chart-4",
  },
]

export default function MetricsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {metrics.map((metric, index) => (
        <div key={index} className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div
                className={`w-2 h-2 rounded-full ${metric.color === "text-chart-3" ? "bg-chart-3" : metric.color === "text-destructive" ? "bg-destructive" : "bg-chart-4"}`}
              ></div>
              <span className="text-card-foreground font-medium">{metric.title}</span>
            </div>
            <metric.icon className={`w-5 h-5 ${metric.color}`} />
          </div>

          <div className="space-y-2">
            <div className="text-2xl font-bold text-card-foreground">{metric.value}</div>
            <div
              className={`text-sm flex items-center space-x-1 ${
                metric.trend === "up" ? "text-chart-3" : "text-destructive"
              }`}
            >
              <span>{metric.change}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
