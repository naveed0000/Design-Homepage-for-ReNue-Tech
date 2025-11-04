import { motion } from "motion/react";
import {
  Home,
  ShoppingBag,
  Building2,
  Headphones,
  Settings,
  X,
} from "lucide-react";
import { Button } from "./ui/button";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { icon: Home, label: "Home", href: "#home" },
  { icon: ShoppingBag, label: "Shop Devices", href: "#shop" },
  { icon: Building2, label: "Enterprise Solutions", href: "#enterprise" },
  { icon: Settings, label: "Services", href: "#services" },
  { icon: Headphones, label: "Support", href: "#support" },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Hamburger Sidebar - All Screens */}
      <motion.aside
        initial={{ x: -320 }}
        animate={{ x: isOpen ? 0 : -320 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed left-0 top-0 h-screen w-72 sm:w-80 bg-white border-r border-[rgba(0,0,0,0.08)] shadow-2xl z-50 pt-6 overflow-y-auto"
      >
        <div className="flex items-center justify-between px-6 mb-8">
          <div className="flex items-center gap-3">
            <motion.div
              className="w-10 h-10 bg-gradient-to-br from-[#0056FF] via-[#0066FF] to-[#0076FF] rounded-xl flex items-center justify-center shadow-lg shadow-[#0056FF]/30"
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              <span
                className="text-white"
                style={{ fontSize: "20px", fontWeight: 700 }}
              >
                R
              </span>
            </motion.div>
            <span
              className="text-[#1C1C1C]"
              style={{ fontSize: "18px", fontWeight: 600 }}
            >
              ReNue Tech
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-[#EF4444]/10 hover:text-[#EF4444] transition-colors"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <nav className="px-6 pb-6">
          <div className="space-y-2">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : -20 }}
                  transition={{ delay: index * 0.05 }}
                  className="group flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-[#0056FF]/10 hover:to-[#0066FF]/5 transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#F5F5F5] to-[#FAFAFA] group-hover:from-[#0056FF]/20 group-hover:to-[#0066FF]/10 flex items-center justify-center transition-all shadow-sm">
                    <Icon className="w-5 h-5 text-[#717182] group-hover:text-[#0056FF] transition-colors" />
                  </div>
                  <span
                    className="text-[#1C1C1C] group-hover:text-[#0056FF] transition-colors"
                    style={{ fontSize: "16px", fontWeight: 500 }}
                  >
                    {item.label}
                  </span>
                  <div className="ml-auto w-0 h-8 bg-gradient-to-r from-[#0056FF] to-[#0066FF] rounded-full group-hover:w-1 transition-all" />
                </motion.a>
              );
            })}
          </div>

          {/* Promo Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 20 }}
            transition={{ delay: 0.3 }}
            className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-[#0056FF] to-[#0066FF] text-white shadow-xl shadow-[#0056FF]/30"
          >
            <h4 className="mb-2" style={{ fontSize: "16px", fontWeight: 600 }}>
              Enterprise Deals
            </h4>
            <p
              className="mb-4 opacity-90"
              style={{ fontSize: "14px", lineHeight: 1.5 }}
            >
              Get up to 30% off on bulk orders
            </p>
            <Button className="w-full bg-white text-[#0056FF] hover:bg-[#F5F5F5] rounded-lg shadow-lg transition-all hover:shadow-xl">
              Learn More
            </Button>
          </motion.div>
        </nav>
      </motion.aside>
    </>
  );
}
