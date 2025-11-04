import { Search, ShoppingCart, User, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import { Badge } from "./ui/badge";

interface HeaderProps {
  isBusinessMode: boolean;
  onToggleMode: () => void;
  onMenuClick: () => void;
}

export function Header({ isBusinessMode, onToggleMode, onMenuClick }: HeaderProps) {
  return (
    <header className=" w-full max-w-[1200px] fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[rgba(0,0,0,0.08)] shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-3 lg:py-4">
        <div className="flex items-center justify-between lg:grid lg:grid-cols-3 gap-4">
          {/* Left - Menu Button (Mobile/Tablet) & Search */}
          <div className="flex items-center gap-2 lg:gap-4">
            <motion.button
              onClick={onMenuClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg text-[#1C1C1C] hover:text-[#0056FF] hover:bg-[#0056FF]/10 transition-all"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="hidden sm:flex text-[#1C1C1C] hover:text-[#0056FF] hover:bg-[#0056FF]/10 transition-all"
            >
              <Search className="w-5 h-5" />
            </Button>
          </div>

          {/* Center - Logo */}
          <div className="flex items-center justify-center gap-2">
            <motion.div 
              className="w-10 h-10 bg-gradient-to-br from-[#0056FF] via-[#0066FF] to-[#0076FF] rounded-xl flex items-center justify-center shadow-lg shadow-[#0056FF]/25"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <span className="text-white" style={{ fontSize: '20px', fontWeight: 700 }}>R</span>
            </motion.div>
            <span className="text-[#1C1C1C] hidden sm:block" style={{ fontSize: '20px', fontWeight: 600 }}>
              ReNue Tech
            </span>
          </div>

          {/* Right - Actions */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="sm:hidden text-[#1C1C1C] hover:text-[#0056FF] hover:bg-[#0056FF]/10"
            >
              <Search className="w-5 h-5" />
            </Button>
            
            <div className="hidden sm:flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative text-[#1C1C1C] hover:text-[#0056FF] hover:bg-[#0056FF]/10 transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-gradient-to-br from-[#FF6B00] to-[#FF8533] border-0 text-white" style={{ fontSize: '10px' }}>
                  3
                </Badge>
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-[#1C1C1C] hover:text-[#0056FF] hover:bg-[#0056FF]/10 transition-all"
              >
                <User className="w-5 h-5" />
              </Button>
            </div>

            {/* Business Mode Toggle Switch */}
            <motion.button
              onClick={onToggleMode}
              className="relative flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full border-2 transition-all group"
              style={{
                borderColor: isBusinessMode ? '#10B981' : '#E0E0E0',
                background: 'white',
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span 
                className="hidden sm:block transition-colors whitespace-nowrap"
                style={{ 
                  color: isBusinessMode ? '#10B981' : '#717182',
                  fontSize: '13px',
                  fontWeight: 500
                }}
              >
                Business Mode
              </span>
              
              {/* Switch Component */}
              <div 
                className="relative w-11 h-6 rounded-full transition-all"
                style={{
                  background: isBusinessMode 
                    ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
                    : 'linear-gradient(135deg, #E0E0E0 0%, #C9C9C9 100%)',
                }}
              >
                <motion.div
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-lg"
                  animate={{ x: isBusinessMode ? 22 : 2 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  {isBusinessMode && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-full h-full rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center"
                    >
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </motion.div>
                  )}
                </motion.div>
                
                {/* Glow effect */}
                {isBusinessMode && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-[#10B981] blur-md opacity-50"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
}
