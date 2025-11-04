import { motion } from "motion/react";
import { Award, Clock, MapPin, Shield, Headphones, Truck } from "lucide-react";

const benefits = [
  {
    icon: Award,
    title: "Certified Refurbished & Warranty",
    description: "Every device undergoes rigorous 40-point quality testing and comes with comprehensive warranty coverage.",
    color: "from-[#0056FF] to-[#0066FF]",
    bgGlow: "bg-[#0056FF]/10",
  },
  {
    icon: Clock,
    title: "On-Time Service Guaranteed",
    description: "We respect your time. 98% on-time delivery rate with real-time tracking for all orders.",
    color: "from-[#10B981] to-[#059669]",
    bgGlow: "bg-[#10B981]/10",
  },
  {
    icon: MapPin,
    title: "Pan-India Coverage",
    description: "Seamless delivery and service across 500+ cities. From metros to tier-3 towns, we've got you covered.",
    color: "from-[#8B5CF6] to-[#7C3AED]",
    bgGlow: "bg-[#8B5CF6]/10",
  },
  {
    icon: Shield,
    title: "Quality Assurance Promise",
    description: "30-day money-back guarantee and extended warranty options. Your satisfaction is our priority.",
    color: "from-[#F59E0B] to-[#D97706]",
    bgGlow: "bg-[#F59E0B]/10",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    description: "Round-the-clock assistance through phone, email, and chat. Expert help whenever you need it.",
    color: "from-[#EF4444] to-[#DC2626]",
    bgGlow: "bg-[#EF4444]/10",
  },
  {
    icon: Truck,
    title: "Free Installation & Setup",
    description: "Complimentary on-site installation for enterprise orders. Professional setup at no extra cost.",
    color: "from-[#06B6D4] to-[#0891B2]",
    bgGlow: "bg-[#06B6D4]/10",
  },
];

export function WhyChoose() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-[#FAFAFA]" id="services">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-[#1C1C1C] mb-4" style={{ fontSize: '36px', fontWeight: 600 }}>
            Why Choose ReNue Tech
          </h2>
          <p className="text-[#717182]" style={{ fontSize: '18px' }}>
            Trusted by individuals and enterprises across India
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group relative bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.08)] hover:border-transparent transition-all hover:shadow-2xl overflow-hidden`}
              >
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${benefit.color} p-[2px] rounded-2xl -z-10`}>
                  <div className="w-full h-full bg-white rounded-2xl" />
                </div>

                {/* Glow effect */}
                <motion.div 
                  className={`absolute -inset-1 ${benefit.bgGlow} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-20`}
                  animate={{ 
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-5 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-[#1C1C1C] mb-2" style={{ fontSize: '18px', fontWeight: 600 }}>
                  {benefit.title}
                </h3>
                
                <p className="text-[#717182]" style={{ fontSize: '15px', lineHeight: 1.6 }}>
                  {benefit.description}
                </p>

                {/* Animated accent line */}
                <motion.div 
                  className={`mt-5 h-1 bg-gradient-to-r ${benefit.color} rounded-full`}
                  initial={{ width: 0 }}
                  whileInView={{ width: '3rem' }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
