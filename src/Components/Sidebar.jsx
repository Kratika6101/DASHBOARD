import { Home, FileText, Receipt, BarChart3, TrendingUp, Users, Settings, HelpCircle } from "lucide-react"

const sidebarItems = [
  { icon: Home, label: "Dashboard", active: true },
  { icon: FileText, label: "Transaction" },
  { icon: Receipt, label: "Invoicing" },
  { icon: BarChart3, label: "Report" },
  { icon: TrendingUp, label: "Analytics" },
  { icon: Users, label: "Team" },
  { icon: Settings, label: "Settings" },
  { icon: HelpCircle, label: "Help" },
]

export default function Sidebar() {
  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <span className="text-sidebar-primary-foreground font-bold text-sm">F</span>
          </div>
          <span className="font-bold text-sidebar-foreground">FinanceApp</span>
        </div>
      </div>

      <nav className="px-4 space-y-2">
        {sidebarItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
              item.active
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
