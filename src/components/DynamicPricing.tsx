import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ShoppingCart, FileText } from "lucide-react";

interface DynamicPricingProps {
  isBusinessMode: boolean;
}

const consumerProducts = [
  {
    id: 1,
    name: "MacBook Air M1",
    specs: "8GB RAM | 256GB SSD",
    price: "₹45,999",
    image: "https://images.unsplash.com/photo-1653976499575-6aacb2644727?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWZ1cmJpc2hlZCUyMGxhcHRvcHxlbnwxfHx8fDE3NjIyNDExOTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Excellent",
  },
  {
    id: 2,
    name: "iPhone 12 Pro",
    specs: "128GB | Unlocked",
    price: "₹38,499",
    image: "https://images.unsplash.com/photo-1761645337339-9bf0697f3b0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHBob25lfGVufDF8fHx8MTc2MjE5MDQ4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Like New",
  },
  {
    id: 3,
    name: "Dell XPS 15",
    specs: "16GB RAM | 512GB SSD",
    price: "₹62,999",
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNrdG9wJTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzYyMTQ5MjQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Excellent",
  },
  {
    id: 4,
    name: "HP EliteDesk 800",
    specs: "Intel i7 | 16GB | 512GB",
    price: "₹35,999",
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNrdG9wJTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzYyMTQ5MjQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Very Good",
  },
];

const bulkPricing = [
  { quantity: "10-25 Units", laptop: "₹42,000", desktop: "₹32,000", server: "₹85,000" },
  { quantity: "26-50 Units", laptop: "₹40,000", desktop: "₹30,000", server: "₹82,000" },
  { quantity: "51-100 Units", laptop: "₹38,000", desktop: "₹28,000", server: "₹78,000" },
  { quantity: "100+ Units", laptop: "Custom Quote", desktop: "Custom Quote", server: "Custom Quote" },
];

export function DynamicPricing({ isBusinessMode }: DynamicPricingProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-[#FAFAFA]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {!isBusinessMode ? (
            <motion.div
              key="consumer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-[#1C1C1C] mb-4" style={{ fontSize: '36px', fontWeight: 600 }}>
                  Shop Certified Devices Under ₹70,000
                </h2>
                <p className="text-[#717182]" style={{ fontSize: '18px' }}>
                  Premium refurbished devices with warranty and quality guarantee
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {consumerProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group relative bg-white rounded-2xl overflow-hidden border border-[rgba(0,0,0,0.08)] hover:border-transparent transition-all hover:shadow-2xl"
                  >
                    {/* Gradient border effect on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-[#0056FF] to-[#0066FF] p-[2px] rounded-2xl -z-10">
                      <div className="w-full h-full bg-white rounded-2xl" />
                    </div>

                    <div className="relative h-40 sm:h-48 bg-gradient-to-br from-[#F5F5F5] to-[#FAFAFA] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <Badge className="absolute top-3 right-3 bg-gradient-to-r from-[#10B981] to-[#059669] text-white border-0 shadow-lg">
                        {product.condition}
                      </Badge>
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="p-5 sm:p-6">
                      <h3 className="text-[#1C1C1C] mb-2" style={{ fontSize: '17px', fontWeight: 600 }}>
                        {product.name}
                      </h3>
                      <p className="text-[#717182] mb-4" style={{ fontSize: '13px' }}>
                        {product.specs}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0056FF] to-[#0066FF]" style={{ fontSize: '22px', fontWeight: 600 }}>
                          {product.price}
                        </span>
                        <Button 
                          size="sm" 
                          className="bg-gradient-to-r from-[#0056FF] to-[#0066FF] hover:from-[#0046DD] hover:to-[#0056FF] text-white rounded-lg shadow-lg shadow-[#0056FF]/30 group-hover:shadow-xl group-hover:shadow-[#0056FF]/40 transition-all"
                        >
                          <ShoppingCart className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="business"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <h2 className="text-[#1C1C1C] mb-4" style={{ fontSize: '36px', fontWeight: 600 }}>
                  Power Your Office with Enterprise-Grade Equipment
                </h2>
                <p className="text-[#717182]" style={{ fontSize: '18px' }}>
                  Volume pricing for businesses — save more as you scale
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-[rgba(0,0,0,0.08)] overflow-hidden shadow-lg">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-[#F5F5F5] to-[#FAFAFA]">
                      <tr>
                        <th className="px-6 py-4 text-left text-[#1C1C1C]" style={{ fontSize: '14px', fontWeight: 600 }}>
                          Order Quantity
                        </th>
                        <th className="px-6 py-4 text-left text-[#1C1C1C]" style={{ fontSize: '14px', fontWeight: 600 }}>
                          Laptops (per unit)
                        </th>
                        <th className="px-6 py-4 text-left text-[#1C1C1C]" style={{ fontSize: '14px', fontWeight: 600 }}>
                          Desktops (per unit)
                        </th>
                        <th className="px-6 py-4 text-left text-[#1C1C1C]" style={{ fontSize: '14px', fontWeight: 600 }}>
                          Servers (per unit)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {bulkPricing.map((tier, index) => (
                        <motion.tr
                          key={tier.quantity}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="border-t border-[rgba(0,0,0,0.08)] hover:bg-[#FAFAFA] transition-colors"
                        >
                          <td className="px-6 py-4 text-[#1C1C1C]" style={{ fontSize: '16px', fontWeight: 500 }}>
                            {tier.quantity}
                          </td>
                          <td className="px-6 py-4 text-[#0056FF]" style={{ fontSize: '16px', fontWeight: 600 }}>
                            {tier.laptop}
                          </td>
                          <td className="px-6 py-4 text-[#0056FF]" style={{ fontSize: '16px', fontWeight: 600 }}>
                            {tier.desktop}
                          </td>
                          <td className="px-6 py-4 text-[#0056FF]" style={{ fontSize: '16px', fontWeight: 600 }}>
                            {tier.server}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-6 bg-gradient-to-r from-[#FAFAFA] to-white border-t border-[rgba(0,0,0,0.08)]">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <h4 className="text-[#1C1C1C] mb-1" style={{ fontSize: '18px', fontWeight: 600 }}>
                        Need a Custom Solution?
                      </h4>
                      <p className="text-[#717182]" style={{ fontSize: '14px' }}>
                        Get a personalized quote for bulk orders and enterprise setups
                      </p>
                    </div>
                    <Button className="bg-gradient-to-r from-[#C9C9C9] to-[#E0E0E0] hover:from-[#B9B9B9] hover:to-[#D0D0D0] text-[#1C1C1C] px-8 py-6 rounded-xl">
                      <FileText className="w-5 h-5 mr-2" />
                      Request Bulk Quote
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
