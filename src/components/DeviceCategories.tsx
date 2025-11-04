import { motion } from "motion/react";
import { Laptop, Monitor, Smartphone, Server, Phone, Network } from "lucide-react";

const categories = [
  { icon: Laptop, label: "Laptops", count: "250+ Models", gradient: "from-[#0056FF] to-[#0066FF]", bg: "from-[#0056FF]/10 to-[#0066FF]/5" },
  { icon: Monitor, label: "Desktops", count: "180+ Models", gradient: "from-[#10B981] to-[#059669]", bg: "from-[#10B981]/10 to-[#059669]/5" },
  { icon: Smartphone, label: "Smartphones", count: "320+ Models", gradient: "from-[#8B5CF6] to-[#7C3AED]", bg: "from-[#8B5CF6]/10 to-[#7C3AED]/5" },
  { icon: Server, label: "Servers", count: "90+ Models", gradient: "from-[#F59E0B] to-[#D97706]", bg: "from-[#F59E0B]/10 to-[#D97706]/5" },
  { icon: Phone, label: "Intercoms", count: "50+ Models", gradient: "from-[#EF4444] to-[#DC2626]", bg: "from-[#EF4444]/10 to-[#DC2626]/5" },
  { icon: Network, label: "Networking", count: "120+ Models", gradient: "from-[#06B6D4] to-[#0891B2]", bg: "from-[#06B6D4]/10 to-[#0891B2]/5" },
];

export function DeviceCategories() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white" id="shop">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-[#1C1C1C] mb-4" style={{ fontSize: '36px', fontWeight: 600 }}>
            Browse by Category
          </h2>
          <p className="text-[#717182]" style={{ fontSize: '18px' }}>
            Premium refurbished technology across all major categories
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  y: -8,
                  scale: 1.02,
                }}
                className="group bg-white rounded-2xl p-5 sm:p-6 border border-[rgba(0,0,0,0.08)] cursor-pointer transition-all hover:border-transparent hover:shadow-xl overflow-hidden relative"
              >
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${category.gradient} p-[2px] rounded-2xl -z-10`}>
                  <div className="w-full h-full bg-white rounded-2xl" />
                </div>

                <div className="relative flex flex-col items-center text-center gap-3 sm:gap-4">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br ${category.bg} group-hover:${category.gradient} flex items-center justify-center transition-all shadow-lg group-hover:shadow-xl`}>
                    <Icon className={`w-7 h-7 sm:w-8 sm:h-8 text-[#1C1C1C] group-hover:text-white transition-colors`} />
                  </div>
                  <div>
                    <h3 className="text-[#1C1C1C] mb-1" style={{ fontSize: '15px', fontWeight: 600 }}>
                      {category.label}
                    </h3>
                    <p className="text-[#717182]" style={{ fontSize: '13px' }}>
                      {category.count}
                    </p>
                  </div>
                  <motion.div 
                    className={`h-0.5 bg-gradient-to-r ${category.gradient} rounded-full`}
                    initial={{ width: 0 }}
                    whileInView={{ width: '3rem' }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
