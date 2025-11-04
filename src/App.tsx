import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Hero } from "./components/Hero";
import { DeviceCategories } from "./components/DeviceCategories";
import { DynamicPricing } from "./components/DynamicPricing";
import { EnterpriseSection } from "./components/EnterpriseSection";
import { WhyChoose } from "./components/WhyChoose";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";
import { ToastContainer, toast } from "react-toastify";
// @ts-ignore: TypeScript can't find type declarations for CSS side-effect import
import "react-toastify/dist/ReactToastify.css";
import { ArrowUp, ArrowUpFromDot, CheckCircle } from "lucide-react"; // ✅ or any icon you prefer

export default function App() {
  const [isBusinessMode, setIsBusinessMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  console.log("isBusinessMode: ", isBusinessMode);

  const handleToggleMode = () => {
    setIsBusinessMode((prev) => {
      const newMode = !prev;
      return newMode;
    });
  };

  const handleMenuClick = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };
  useEffect(() => {
    toast.success(
      <div className="flex items-center justify-between gap-8 w-50 md:flex md:items-center md:justify-center md:gap-3 md:w-full">
          {/* <ArrowUpFromDot className="text-green-500 w-5 h-5" /> */}
          <span>{"Are you a Business?"}</span>
        <ArrowUp className="text-green-500 w-6 h-6" />
      </div>,
      {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
        style: {
          // color: newMode ? "#10B981" : "#717182",
          // backgroundColor: newMode ? "#ECFDF5" : "#F9FAFB",
          backgroundColor: "#10B981",
          marginTop: "60px", // shifts toast slightly down
          // marginInlineStart: "10px",
          width: "max-content",
          paddingInline: "40px",
          
        },
        icon: false, // ✅ disable default icon since we're adding our own
      }
    );
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Header
        isBusinessMode={isBusinessMode}
        onToggleMode={handleToggleMode}
        onMenuClick={handleMenuClick}
      />

      <Sidebar isOpen={isSidebarOpen} onClose={handleCloseSidebar} />

      <main className="transition-all">
        <Hero isBusinessMode={isBusinessMode} />
        <DeviceCategories />
        <DynamicPricing isBusinessMode={isBusinessMode} />
        <EnterpriseSection />
        <WhyChoose />
        <Testimonials isBusinessMode={isBusinessMode} />
      </main>

      <Footer />
      <ToastContainer />
    </div>
  );
}
