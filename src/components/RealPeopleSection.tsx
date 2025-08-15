import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, TrendingUp, DollarSign, Target, ChevronLeft, ChevronRight } from 'lucide-react';

interface RealPeopleSectionProps {
  onCtaClick: () => void;
}

export const RealPeopleSection: React.FC<RealPeopleSectionProps> = ({ onCtaClick }) => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  const carouselImages = [
    "https://i.imgur.com/Uz9nFIl.png",
    "https://i.imgur.com/BjchGoh.png",
    "https://i.imgur.com/tcdr2OR.png"
  ];

  const people = [
    {
      name: "Carlos Mendes",
      age: 28,
      profession: "Designer",
      location: "São Paulo, SP",
      result: "Primeiro mês: +R$ 3.200",
      story: "Estava travado há 2 anos no mesmo emprego. Em 5 dias já estava executando planos que ficaram meses parados. Hoje tenho minha própria agência.",
      icon: DollarSign,
      color: "text-green-500"
    },
    {
      name: "Marina Silva",
      age: 31,
      profession: "Empreendedora",
      location: "Rio de Janeiro, RJ",
      result: "Dobrou a produtividade",
      story: "Me autossabotava constantemente. O método me deu clareza total. Parei de procrastinar e finalmente consegui focar no que realmente importa.",
      icon: TrendingUp,
      color: "text-blue-500"
    },
    {
      name: "Rafael Lima",
      age: 25,
      profession: "Programador",
      location: "Belo Horizonte, MG",
      result: "Mudança em 7 dias",
      story: "Cansado de motivação vazia. Este método é direto e funciona. Sem enrolação, só técnicas que realmente transformam sua mentalidade.",
      icon: Target,
      color: "text-purple-500"
    },
    {
      name: "Ana Paula",
      age: 29,
      profession: "Consultora",
      location: "Brasília, DF",
      result: "Nova carreira em 30 dias",
      story: "Estava travada há anos na mesma função. O método me deu coragem para sair da zona de conforto. Hoje sou consultora independente.",
      icon: Star,
      color: "text-yellow-500"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [carouselImages.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  return (
    <section ref={ref} className="relative bg-gradient-to-b from-gray-900 to-black py-20 px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 20%, rgba(231, 199, 95, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 80%, rgba(42, 230, 125, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 20%, rgba(231, 199, 95, 0.1) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-black text-4xl md:text-6xl text-white mb-6 font-['Anton']">
            PESSOAS <span className="text-[#E7C75F]">REAIS</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Que saíram do modo "travado" e transformaram suas vidas
          </p>
        </motion.div>

        {/* Image Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-4xl mx-auto mb-16"
        >
          <div className="relative bg-black/50 backdrop-blur-sm border border-[#E7C75F]/30 rounded-xl overflow-hidden shadow-2xl">
            <div className="relative h-96 md:h-[500px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={carouselImages[currentIndex]}
                  alt={`Resultado ${currentIndex + 1}`}
                  className="w-full h-full object-contain"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                />
              </AnimatePresence>

              {/* Navigation buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {carouselImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? 'bg-[#E7C75F] scale-125' 
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              {/* Badge */}
              <div className="absolute top-4 right-4 bg-green-600/90 text-white px-4 py-2 rounded-lg text-sm font-bold">
                💰 RESULTADOS REAIS
              </div>
            </div>
          </div>
        </motion.div>

        {/* People testimonials without photos */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {people.map((person, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gradient-to-br from-black/80 to-gray-900/80 backdrop-blur-sm border border-[#E7C75F]/30 rounded-xl p-8 hover:border-[#E7C75F]/60 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{person.name}</h3>
                <p className="text-[#E7C75F] font-semibold">{person.profession}</p>
                <p className="text-white/60 text-sm">{person.age} anos • {person.location}</p>
                
                <div className="flex items-center space-x-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#E7C75F] fill-current" />
                  ))}
                </div>
              </div>

              <div className={`bg-gradient-to-r from-${person.color.split('-')[1]}-500/20 to-transparent border border-${person.color.split('-')[1]}-500/30 rounded-lg p-4 mb-4`}>
                <div className="flex items-center space-x-2">
                  <person.icon className={`w-5 h-5 ${person.color}`} />
                  <span className={`font-bold ${person.color}`}>
                    ✓ {person.result}
                  </span>
                </div>
              </div>

              <blockquote className="text-white/90 italic leading-relaxed">
                "{person.story}"
              </blockquote>

              {/* Verification badge */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-green-400 text-sm font-semibold">Depoimento verificado</span>
                </div>
                <span className="text-white/40 text-xs">Há 2 dias</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social proof numbers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-[#E7C75F]/10 to-green-500/10 border border-[#E7C75F]/30 rounded-xl p-8 text-center mb-12"
        >
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-4xl font-black text-[#E7C75F] mb-2 font-['Anton']">2.847+</div>
              <p className="text-white/80">Pessoas transformadas</p>
            </div>
            <div>
              <div className="text-4xl font-black text-green-400 mb-2 font-['Anton']">97%</div>
              <p className="text-white/80">Taxa de satisfação</p>
            </div>
            <div>
              <div className="text-4xl font-black text-blue-400 mb-2 font-['Anton']">7</div>
              <p className="text-white/80">Dias para ver resultados</p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center"
        >
          <p className="text-white/80 text-lg mb-6">
            Você pode ser o próximo depoimento de sucesso
          </p>
          
          <motion.button
            onClick={onCtaClick}
            className="group relative bg-gradient-to-r from-[#E7C75F] to-[#d4b84a] hover:from-green-600 hover:to-green-700 text-black hover:text-white font-black text-xl px-12 py-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-2xl overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 30px rgba(231, 199, 95, 0.4)',
                '0 0 60px rgba(231, 199, 95, 0.7)',
                '0 0 30px rgba(231, 199, 95, 0.4)'
              ]
            }}
            transition={{
              boxShadow: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <span className="relative z-10">QUERO SER O PRÓXIMO SUCESSO</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};