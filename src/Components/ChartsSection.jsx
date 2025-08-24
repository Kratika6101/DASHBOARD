import { MoreHorizontal, Download, TrendingUp } from "lucide-react"

export default function ChartsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Team Payments */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-card-foreground">Team Payments</h3>
          <button className="text-muted-foreground hover:text-foreground">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>

        <div className="text-sm text-muted-foreground mb-4">17th Nov, 2023</div>

        <div className="flex items-center space-x-2">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={`/diverse-team-meeting.png?height=32&width=32&query=team member ${i}`}
                alt={`Team member ${i}`}
                className="w-8 h-8 rounded-full border-2 border-background"
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">+20</span>
        </div>
      </div>

      {/* Income Statistics */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-card-foreground">Income Statistics</h3>
          <button className="p-2 bg-foreground text-background rounded-full">
            <Download className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="w-4 h-4 text-chart-3" />
          <span className="text-sm text-chart-3">16.5%</span>
        </div>

        <div className="h-32 flex items-end justify-between space-x-2">
          {[40, 60, 45, 80, 35, 70, 55].map((height, i) => (
            <div key={i} className="flex-1 bg-chart-1 rounded-t" style={{ height: `${height}%` }}></div>
          ))}
        </div>
      </div>

      {/* Upgrade Plan Card */}
      <div className="bg-gradient-to-br from-primary to-accent p-6 rounded-lg text-primary-foreground">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-2xl font-bold">$29.9</div>
            <div className="text-sm opacity-90">Per Month</div>
          </div>
          <button className="p-2 bg-white/20 rounded-full">
            <TrendingUp className="w-4 h-4" />
          </button>
        </div>

        <h3 className="text-lg font-semibold mb-4">Choose Best Plan for You!</h3>

        <button className="w-full bg-foreground text-background py-2 px-4 rounded-lg font-medium">Upgrade Now</button>
      </div>
    </div>
  )
}
