import { motion } from "motion/react";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  isBusinessMode: boolean;
}

export function Hero({ isBusinessMode }: HeroProps) {
  return (
    <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20 overflow-hidden" id="home">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#FAFAFA] to-white opacity-60" />
      
      {/* Animated background elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-[#0056FF]/10 to-transparent rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-gradient-to-br from-[#10B981]/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              key={isBusinessMode ? 'business' : 'consumer'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 
                className="mb-4 sm:mb-6 text-[#1C1C1C] text-4xl sm:text-5xl lg:text-6xl"
                style={{ fontWeight: 600, lineHeight: 1.1 }}
              >
                {isBusinessMode ? (
                  <>
                    Enterprise-Grade<br />
                    Tech Solutions
                  </>
                ) : (
                  <>
                    Refurbished.<br />
                    Reliable. Ready for Work.
                  </>
                )}
              </h1>
              
              <p 
                className="mb-6 sm:mb-8 text-[#717182] max-w-xl text-base sm:text-lg"
                style={{ lineHeight: 1.6 }}
              >
                {isBusinessMode
                  ? "Power your business with certified refurbished IT infrastructure. From laptops to servers, we equip enterprises with reliable, cost-effective technology."
                  : "Certified devices for creators and enterprise solutions for growing businesses. Premium quality, rigorously tested, warranty-backed."}
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  className="px-8 py-6 bg-gradient-to-r from-[#0056FF] to-[#0066FF] hover:from-[#0046DD] hover:to-[#0056FF] text-white rounded-xl shadow-lg shadow-[#0056FF]/30 transition-all group"
                  style={{ fontSize: '16px' }}
                >
                  {isBusinessMode ? "Request Enterprise Quote" : "Shop Devices"}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button
                  variant="outline"
                  className="px-8 py-6 border-2 border-[#E0E0E0] bg-white hover:bg-white hover:border-[#0056FF] text-[#1C1C1C] hover:text-[#0056FF] rounded-xl transition-all"
                  style={{ fontSize: '16px' }}
                >
                  {isBusinessMode ? "See Case Studies" : "Browse Categories"}
                </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-8 lg:mt-0"
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
              <img
                src="https://images.unsplash.com/photo-1596443019365-eb263a588404?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwd29ya3NwYWNlJTIwbGFwdG9wfGVufDF8fHx8MTc2MjE3NzMwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Minimal workspace"
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0056FF]/10 to-transparent" />
            </div>

            {/* Floating accent elements */}
            <motion.div
              className="absolute -top-6 -right-6 w-20 sm:w-24 h-20 sm:h-24 rounded-2xl bg-gradient-to-br from-[#0056FF] to-[#0066FF] opacity-20 blur-2xl"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 sm:w-32 h-24 sm:h-32 rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] opacity-20 blur-2xl"
              animate={{ scale: [1, 1.1, 1], rotate: [0, -90, 0] }}
              transition={{ duration: 10, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
