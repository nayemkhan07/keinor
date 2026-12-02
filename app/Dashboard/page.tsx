import DashboardSidebar from "@/components/Sidebar";
import DashboardNavbar from "@/components/DashboardNavbar";

export default function Dashboard() {
    return (
        <div>
            <DashboardSidebar />

            <div className="ml-64">
                <DashboardNavbar />

                <main className="min-h-screen bg-[#faf7f1] p-8">
                    <h1 className="text-3xl font-medium text-green-950">
                        Dashboard
                    </h1>
                </main>
            </div>
        </div>
    );
}