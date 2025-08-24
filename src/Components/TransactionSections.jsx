import { MoreHorizontal, TrendingUp } from "lucide-react"

const transactions = [
  {
    name: "Bryan Anderson",
    status: "Order Successful",
    amount: "$29.00",
    avatar: "/bryan-anderson-skater.png",
  },
  {
    name: "Sophia Kelly",
    status: "Order Successful",
    amount: "$12.00",
    avatar: "/portrait-sophia-kelly.png",
  },
  {
    name: "Letusha Asher",
    status: "Order Successful",
    amount: "$39.00",
    avatar: "/stylized-portrait.png",
  },
  {
    name: "Amanda Johnson",
    status: "Order Pending",
    amount: "$45.00",
    avatar: "/amanda-johnson-portrait.png",
  },
]

export default function TransactionsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Monthly Summary */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <h3 className="font-semibold text-card-foreground mb-6">Monthly Summary</h3>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted-foreground">Total Profit</div>
              <div className="text-2xl font-bold text-card-foreground">$28.30k</div>
            </div>
            <button className="p-2 bg-foreground text-background rounded-full">
              <TrendingUp className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted-foreground">Total Revenue</div>
              <div className="text-2xl font-bold text-card-foreground">$12.83k</div>
              <div className="text-sm text-chart-3">↗ 24.0%</div>
            </div>
            <button className="p-2 bg-foreground text-background rounded-full">
              <TrendingUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <div className="text-sm text-muted-foreground mb-2">17th Nov 2023</div>
          <div className="h-24 bg-muted rounded flex items-end justify-center space-x-1">
            {[60, 80, 40, 90, 70, 85, 65].map((height, i) => (
              <div key={i} className="w-4 bg-chart-1 rounded-t" style={{ height: `${height}%` }}></div>
            ))}
          </div>
        </div>
      </div>

      {/* Sales Statistic */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <h3 className="font-semibold text-card-foreground mb-6">Sales Statistic</h3>

        <div className="flex items-center justify-center mb-4">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="none" className="text-muted" />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${70 * 2.51} ${100 * 2.51}`}
                className="text-chart-1"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-xl font-bold text-card-foreground">30.564</div>
                <div className="text-xs text-muted-foreground">This Sales</div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          Ensure information remains current for heightened interactions. 🔥
        </div>
      </div>

      {/* Last Transactions */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-card-foreground">Last Transactions</h3>
          <button className="p-2 bg-foreground text-background rounded-full">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          {transactions.map((transaction, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={transaction.avatar || "/placeholder.svg"}
                  alt={transaction.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="font-medium text-card-foreground">{transaction.name}</div>
                  <div className="text-sm text-muted-foreground">{transaction.status}</div>
                </div>
              </div>
              <div className="font-semibold text-card-foreground">{transaction.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
