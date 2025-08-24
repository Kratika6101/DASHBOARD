import { Bell, Search, ChevronDown } from "lucide-react"

export default function TopNavigation() {
  return (
    <header className="bg-background border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <nav className="flex space-x-6">
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium">Dashboard</button>
            <button className="px-4 py-2 text-muted-foreground hover:text-foreground font-medium">Transaction</button>
            <button className="px-4 py-2 text-muted-foreground hover:text-foreground font-medium">Invoicing</button>
            <button className="px-4 py-2 text-muted-foreground hover:text-foreground font-medium">Report</button>
            <button className="px-4 py-2 text-muted-foreground hover:text-foreground font-medium">Analytics</button>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="relative">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
              12
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <img src="/professional-woman-avatar.png" alt="Profile" className="w-8 h-8 rounded-full" />
            <div className="text-sm">
              <div className="font-medium text-foreground">Sarah Johnson</div>
              <div className="text-muted-foreground">Finance Manager</div>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </div>
    </header>
  )
}
