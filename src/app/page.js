// app/dashboard/page.tsx or pages/dashboard.tsx
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Home from "./dashboard/page";
// import Navbar from "@/components/layout/navbar";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="p-8">
        <Home />
        <footer className="mt-auto py-6 text-center">
          <p className="text-sm text-gray-600">Rochelle James Jaudian © 2026</p>
        </footer>
      </main>
    </div>
  );
};

export default Dashboard;
