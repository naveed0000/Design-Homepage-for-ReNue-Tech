import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "./ui/button";

interface TestimonialsProps {
  isBusinessMode: boolean;
}

const consumerTestimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Graphic Designer",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjIyMDQ4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    text: "Bought a refurbished MacBook Air from ReNue Tech and it's been perfect! Looks brand new and works flawlessly. Great value for money.",
    rating: 5,
  },
  {
    id: 2,
    name: "Arjun Patel",
    role: "Software Developer",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjIyMDQ4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    text: "Amazing experience! Got a Dell XPS with warranty at half the price. Customer support was excellent and delivery was super fast.",
    rating: 5,
  },
  {
    id: 3,
    name: "Sneha Reddy",
    role: "Content Creator",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjIyMDQ4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    text: "ReNue Tech made upgrading my tech setup so affordable. The iPhone I bought looks pristine and works like new. Highly recommend!",
    rating: 5,
  },
];

const businessLogos = [
  { name: "TechCorp Solutions", text: "Supplied 50+ laptops" },
  { name: "Digital Dynamics", text: "Complete network setup" },
  { name: "InnovatePro", text: "Enterprise server infrastructure" },
  { name: "CloudFirst Systems", text: "Bulk IT procurement" },
  { name: "NextGen Media", text: "Office hardware setup" },
  { name: "DataHub Analytics", text: "Workstation deployment" },
];

export function Testimonials({ isBusinessMode }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [isBusinessMode]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isBusinessMode) {
        setCurrentIndex((prev) => (prev + 1) % consumerTestimonials.length);
      } else {
        setCurrentIndex((prev) => (prev + 1) % Math.ceil(businessLogos.length / 3));
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [isBusinessMode]);

  const handlePrev = () => {
    if (!isBusinessMode) {
      setCurrentIndex((prev) => (prev - 1 + consumerTestimonials.length) % consumerTestimonials.length);
    } else {
      setCurrentIndex((prev) => (prev - 1 + Math.ceil(businessLogos.length / 3)) % Math.ceil(businessLogos.length / 3));
    }
  };

  const handleNext = () => {
    if (!isBusinessMode) {
      setCurrentIndex((prev) => (prev + 1) % consumerTestimonials.length);
    } else {
      setCurrentIndex((prev) => (prev + 1) % Math.ceil(businessLogos.length / 3));
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white" id="support">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-[#1C1C1C] mb-4" style={{ fontSize: '36px', fontWeight: 600 }}>
            {isBusinessMode ? "Trusted by 250+ Companies" : "Loved by Our Customers"}
          </h2>
          <p className="text-[#717182]" style={{ fontSize: '18px' }}>
            {isBusinessMode 
              ? "Leading businesses rely on ReNue Tech for their IT infrastructure" 
              : "Join thousands of satisfied customers across India"}
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {!isBusinessMode ? (
              <motion.div
                key={`consumer-${currentIndex}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-gradient-to-br from-white to-[#FAFAFA] rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[rgba(0,0,0,0.08)] shadow-lg">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden bg-gradient-to-br from-[#0056FF] to-[#0066FF] shadow-lg flex-shrink-0">
                      <img
                        src={consumerTestimonials[currentIndex].image}
                        alt={consumerTestimonials[currentIndex].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-[#1C1C1C]" style={{ fontSize: '17px', fontWeight: 600 }}>
                        {consumerTestimonials[currentIndex].name}
                      </h4>
                      <p className="text-[#717182]" style={{ fontSize: '14px' }}>
                        {consumerTestimonials[currentIndex].role}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: consumerTestimonials[currentIndex].rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-[#FFB800] text-[#FFB800]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[#1C1C1C]" style={{ fontSize: '16px', lineHeight: 1.7 }}>
                    "{consumerTestimonials[currentIndex].text}"
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`business-${currentIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                  {businessLogos.slice(currentIndex * 3, (currentIndex + 1) * 3).map((company, idx) => (
                    <motion.div
                      key={company.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.08)] hover:border-[#C9C9C9] transition-all text-center"
                    >
                      <div className="w-20 h-20 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#F0F0F0] to-[#FAFAFA] flex items-center justify-center">
                        <span className="text-[#1C1C1C]" style={{ fontSize: '24px', fontWeight: 600 }}>
                          {company.name.charAt(0)}
                        </span>
                      </div>
                      <h4 className="text-[#1C1C1C] mb-2" style={{ fontSize: '16px', fontWeight: 600 }}>
                        {company.name}
                      </h4>
                      <p className="text-[#717182]" style={{ fontSize: '14px' }}>
                        {company.text}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrev}
              className="rounded-full border-[#E0E0E0] hover:border-[#0056FF] hover:text-[#0056FF]"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <div className="flex gap-2">
              {Array.from({ 
                length: isBusinessMode 
                  ? Math.ceil(businessLogos.length / 3) 
                  : consumerTestimonials.length 
              }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className="w-2 h-2 rounded-full transition-all"
                  style={{
                    backgroundColor: currentIndex === idx ? '#0056FF' : '#E0E0E0',
                    width: currentIndex === idx ? '24px' : '8px',
                  }}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              className="rounded-full border-[#E0E0E0] hover:border-[#0056FF] hover:text-[#0056FF]"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
