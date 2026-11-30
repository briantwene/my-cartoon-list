import Header from '../components/Header';
import Footer from '../components/Footer';
import { Outlet, useLoaderData } from 'react-router';

function MainLayout() {
  const user = useLoaderData();
  return (
    <div className="flex flex-col min-h-screen bg-brand-background text-slate-100">
      <Header user={user} />
      <main className="w-full flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
