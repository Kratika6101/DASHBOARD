import "./Dashboard.css";
import Sidebar from "../components/Sidebar"
import TopNavigation from "../components/TopNavigation"
import MetricsCards from "../components/MetricsCards"
import ChartsSection from "../components/ChartsSection"
import TransactionsSection from "../components/TransactionsSection"

export default function Dashboard() {
  return (
    <div className="Dashboard">
      <Sidebar />
      <div className="Dashboard1">
        <TopNavigation />
        <main className="Dashboard2">
          <MetricsCards />
          <ChartsSection />
          <TransactionsSection />
        </main>
      </div>
    </div>
  )
}
