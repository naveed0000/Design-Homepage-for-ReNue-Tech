import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Building2, Shield, Truck, Headphones } from "lucide-react";

export function EnterpriseSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white" id="enterprise">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
              <img
                src="https://images.unsplash.com/photo-1630487656049-6db93a53a7e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc2MjE1NTE4MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Corporate office team"
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0056FF]/20 to-transparent" />
            </div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl border border-[rgba(0,0,0,0.08)]"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#0056FF] to-[#0066FF] flex items-center justify-center shadow-lg">
                  <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <p className="text-[#0056FF]" style={{ fontSize: '20px', fontWeight: 600 }}>250+</p>
                  <p className="text-[#717182]" style={{ fontSize: '12px' }}>Companies Served</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[#1C1C1C] mb-6" style={{ fontSize: '36px', fontWeight: 600 }}>
              Empowering Businesses with Reliable Refurbished Tech
            </h2>
            
            <p className="text-[#717182] mb-8" style={{ fontSize: '18px', lineHeight: 1.7 }}>
              From startups to established enterprises, we provide complete IT infrastructure solutions. 
              Our certified refurbished equipment delivers enterprise performance at a fraction of the cost.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  icon: Shield,
                  title: "Enterprise Warranty",
                  description: "Extended warranty coverage and priority support for business clients",
                },
                {
                  icon: Truck,
                  title: "Free Installation",
                  description: "On-site setup and configuration for bulk orders across India",
                },
                {
                  icon: Headphones,
                  title: "Dedicated Account Manager",
                  description: "Personal support for seamless procurement and ongoing maintenance",
                },
              ].map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, duration: 0.5 }}
                    className="flex gap-4 p-4 rounded-xl hover:bg-[#FAFAFA] transition-colors"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#F5F5F5] to-[#FAFAFA] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#0056FF]" />
                    </div>
                    <div>
                      <h4 className="text-[#1C1C1C] mb-1" style={{ fontSize: '16px', fontWeight: 600 }}>
                        {feature.title}
                      </h4>
                      <p className="text-[#717182]" style={{ fontSize: '14px' }}>
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <Button className="bg-gradient-to-r from-[#C9C9C9] to-[#E0E0E0] hover:from-[#B9B9B9] hover:to-[#D0D0D0] text-[#1C1C1C] px-8 py-6 rounded-xl">
              Request Bulk Quote
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
