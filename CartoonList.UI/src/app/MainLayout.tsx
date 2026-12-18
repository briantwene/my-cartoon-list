import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet, useLoaderData } from "react-router";
import { Toaster } from "sonner";

function MainLayout() {
  const user = useLoaderData();
  return (
    <div className="flex flex-col min-h-screen bg-base-100 text-base-content">
      <Header user={user} />
      <main className="w-full flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}

export default MainLayout;
