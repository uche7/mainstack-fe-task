import Navigation from "@/components/Navigation";
import Dashboard from "@/components/Dashboard";
import Transactions from "@/components/Transactions";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="mx-4 lg:mx-[76px] space-y-16">
        <Dashboard />
        <div className="px-4 sm:px-6">
          <Transactions />
        </div>
      </main>
    </div>
  );
}
