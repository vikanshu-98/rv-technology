import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-background text-text flex flex-col">
      <Navbar />
      <main className="flex-1 w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 2xl:px-20 py-6 md:py-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;

