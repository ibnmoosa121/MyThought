import { useState, useEffect } from "react";
import TiltedCard from "../../ui/tilted-card";
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, RefreshCw, Settings, Users, Lightbulb, Rocket, Monitor, Briefcase, Box, Landmark, BarChart3, Wallet, Brain, Database, Cpu, Truck } from 'lucide-react'
import { ScrollRevealText } from "../../ui/scroll-reveal-text";
import { prefetchPage } from "../../../lib/prefetch";

const services = [
  {
    id: 'software',
    tagline: 'Custom Software Engineering',
    label: 'Software & Technology',
    description: 'We design and build production software—from internal enterprise tools to customer-facing web, mobile, and cloud platforms. Every system is engineered for maintainability, clear ownership, and reliable day-to-day operations.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=75&w=800&auto=format&fit=crop',
    theme: {
      text: 'text-blue-500',
      bg: 'bg-blue-500',
      gradient: 'from-[#4F46E5] via-[#0EA5E9] to-[#22D3EE]',
      waveColor: 'rgba(59, 130, 246, 0.3)',
      plasmaColor: '#3B82F6'
    },
    href: '#/software',
    video: '/videos/software.mp4',
    cards: [
      {
        icon: Code2,
        title: 'New Project Development',
        text: 'Build a new software product from scratch, from mobile apps to multi-service cloud platforms.'
      },
      {
        icon: RefreshCw,
        title: 'Legacy System Overhaul',
        text: 'Replace or refactor aging systems that slow down teams, raise maintenance costs, or block new features.'
      },
      {
        icon: Settings,
        title: 'System Optimization',
        text: 'Connect existing databases, ERPs, and third-party tools through reliable APIs and automated workflows.'
      }
    ]
  },
  {
    id: 'consultancy',
    tagline: 'Market Entry & Operations',
    label: 'Consultancy & Strategy',
    description: 'Our advisors work with leadership teams on regional expansion, regulatory alignment, and practical operational improvements backed by clear execution plans.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=75&w=800&auto=format&fit=crop',
    theme: {
      text: 'text-emerald-500',
      bg: 'bg-emerald-500',
      gradient: 'from-[#059669] via-[#10B981] to-[#34D399]',
      waveColor: 'rgba(16, 185, 129, 0.3)',
      plasmaColor: '#10B981'
    },
    href: '#/consultancy',
    video: '/videos/consultancy.mp4',
    cards: [
      {
        icon: Lightbulb,
        title: 'Strategic Planning',
        text: 'Define practical multi-year roadmaps, market priorities, and resource allocation.'
      },
      {
        icon: Users,
        title: 'Process Optimization',
        text: 'Audit current workflows, remove bottlenecks, and lower operating overhead.'
      },
      {
        icon: Briefcase,
        title: 'Digital Modernization',
        text: 'Adopt the right internal tools and reporting systems to improve how your teams operate day to day.'
      }
    ]
  },
  {
    id: 'talent',
    tagline: 'Workforce & Technical Staffing',
    label: 'Talent & Staffing',
    description: 'We recruit and place vetted technical specialists, field fleets, and operational staff—handling contract staffing, permanent hires, and local compliance.',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=75&w=800&auto=format&fit=crop',
    theme: {
      text: 'text-zinc-300',
      bg: 'bg-zinc-400',
      gradient: 'from-[#F4F4F5] via-[#A1A1AA] to-[#52525B]',
      waveColor: 'rgba(212, 212, 216, 0.3)',
      plasmaColor: '#D4D4D8'
    },
    href: '#/talent',
    video: '/videos/talent.mp4',
    cards: [
      {
        icon: Users,
        title: 'Executive Search',
        text: 'Identify and recruit experienced C-suite and senior leadership for regional expansion.'
      },
      {
        icon: Briefcase,
        title: 'Team Augmentation',
        text: 'Add vetted engineers, coordinators, or field teams quickly to meet project timelines.'
      },
      {
        icon: Monitor,
        title: 'Technical Recruiting',
        text: 'Source software developers, data engineers, and project managers matched to your stack.'
      }
    ]
  },
  {
    id: 'design',
    tagline: 'Product & Brand Design',
    label: 'Design & Creative',
    description: 'We design clear product interfaces, cohesive brand systems, and visual assets grounded in usability research and real customer workflows.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=75&w=800&auto=format&fit=crop',
    theme: {
      text: 'text-pink-500',
      bg: 'bg-pink-500',
      gradient: 'from-[#6366F1] via-[#D946EF] via-[#F43F5E] to-[#F59E0B]',
      waveColor: 'rgba(217, 70, 239, 0.3)',
      plasmaColor: '#EC4899'
    },
    href: '#/design',
    video: '/videos/design.mp4',
    cards: [
      {
        icon: Monitor,
        title: 'UI/UX Design',
        text: 'Design usable web and mobile interfaces backed by user research, wireframes, and usability testing.'
      },
      {
        icon: Lightbulb,
        title: 'Brand Identity',
        text: 'Develop logos, typography, color systems, and practical brand guidelines your team can apply consistently.'
      },
      {
        icon: Rocket,
        title: 'Visual Production',
        text: 'Produce clear product graphics, illustrations, and campaign assets across digital channels.'
      }
    ]
  },
  {
    id: 'ventures',
    tagline: 'Co-Building & Early Capital',
    label: 'Ventures & Innovation',
    description: 'We partner with early-stage founders by combining pre-seed and seed capital, dedicated product engineering, and commercial distribution support.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=75&w=800&auto=format&fit=crop',
    theme: {
      text: 'text-amber-500',
      bg: 'bg-amber-500',
      gradient: 'from-[#F59E0B] via-[#F97316] to-[#FACC15]',
      waveColor: 'rgba(245, 158, 11, 0.3)',
      plasmaColor: '#F59E0B'
    },
    href: '#/ventures',
    video: '/videos/ventures.mp4',
    cards: [
      {
        icon: Rocket,
        title: 'Startup Incubation',
        text: 'Work alongside founders to validate market demand, build an initial product, and land first customers.'
      },
      {
        icon: Users,
        title: 'Growth Support',
        text: 'Support expanding startups with commercial introductions, operational structure, and investor access.'
      },
      {
        icon: Box,
        title: 'Corporate Ventures',
        text: 'Help established companies scope, build, and launch new internal products and business lines.'
      }
    ]
  },
  {
    id: 'fintech',
    tagline: 'Payments & Financial Systems',
    label: 'FinTech & Banking',
    description: 'We engineer compliant payment gateways, accounting ledgers, and financial monitoring tools built for regulated institutions and merchants.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=75&w=800&auto=format&fit=crop',
    theme: {
      text: 'text-teal-500',
      bg: 'bg-teal-500',
      gradient: 'from-[#0D9488] via-[#06B6D4] to-[#10B981]',
      waveColor: 'rgba(13, 148, 136, 0.3)',
      plasmaColor: '#14B8A6'
    },
    href: '#/fintech',
    video: '/videos/fintech.mp4',
    cards: [
      {
        icon: Landmark,
        title: 'Digital Payments',
        text: 'Integrate multi-gateway payment routing, checkout flows, and compliant transaction processing.'
      },
      {
        icon: Wallet,
        title: 'Distributed Ledgers',
        text: 'Build auditable ledger architectures and automated settlement workflows.'
      },
      {
        icon: BarChart3,
        title: 'Financial Analytics',
        text: 'Build real-time reporting dashboards, reconciliation monitors, and transaction risk scoring.'
      }
    ]
  },
  {
    id: 'ai-analytics',
    tagline: 'Applied ML & Data Platforms',
    label: 'AI & Data Analytics',
    description: 'We build data warehouses, machine learning models, and document automation tools that turn operational records into reliable reporting and workflows.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=75&w=800&auto=format&fit=crop',
    theme: {
      text: 'text-indigo-500',
      bg: 'bg-indigo-500',
      gradient: 'from-[#4F46E5] via-[#6366F1] to-[#818CF8]',
      waveColor: 'rgba(79, 70, 229, 0.3)',
      plasmaColor: '#6366F1'
    },
    href: '#/ai-analytics',
    video: '/videos/ai.mp4',
    cards: [
      {
        icon: Brain,
        title: 'Machine Learning',
        text: 'Train and deploy custom forecasting, classification, and anomaly detection models on your operational data.'
      },
      {
        icon: Database,
        title: 'Data Engineering',
        text: 'Build clean ETL pipelines and cloud data warehouses so teams work from accurate, governed data.'
      },
      {
        icon: Cpu,
        title: 'Applied AI',
        text: 'Integrate language models and computer vision into document review, search, and support workflows.'
      }
    ]
  },
  {
    id: 'logistics',
    tagline: 'Freight & Fleet Operations',
    label: 'Logistics & Fleet',
    description: 'We manage international freight forwarding, customs clearance, and local fleet delivery with clear tracking across every leg of the shipment.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=75&w=800&auto=format&fit=crop',
    theme: {
      text: 'text-cyan-500',
      bg: 'bg-cyan-500',
      gradient: 'from-[#06B6D4] via-[#22D3EE] to-[#0891B2]',
      waveColor: 'rgba(6, 182, 212, 0.3)',
      plasmaColor: '#06B6D4'
    },
    href: '#/logistics',
    video: '/videos/logistics.mp4',
    cards: [
      {
        icon: Truck,
        title: 'Freight Forwarding',
        text: 'Coordinate air, sea, and land freight with managed customs clearance and milestone tracking.'
      },
      {
        icon: Box,
        title: 'Last-Mile Delivery',
        text: 'Run local fulfillment and fleet dispatch operations tailored for the Middle East market.'
      },
      {
        icon: Settings,
        title: 'Supply Chain Reporting',
        text: 'Use shipment telemetry and automated alerts to shorten transit times and cut handling overhead.'
      }
    ]
  }
]

export default function ServicesTabs() {
  const [activeTab, setActiveTab] = useState(services[0].id)
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 768;
    }
    return false;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-black text-white relative overflow-hidden min-h-0 md:min-h-[800px]">
      {/* Background Gradients (Standardized) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 design-grid opacity-[0.03]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12">
          <div className="flex justify-center lg:justify-start">
            <ScrollRevealText
              text="Our service practices"
              className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-2"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Left Column: Tabs */}
          <div className="lg:w-64 shrink-0 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-2 lg:gap-3 justify-start scrollbar-none snap-x snap-mandatory relative z-20">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                onMouseEnter={() => prefetchPage(service.id)}
                className={`text-left text-sm lg:text-base font-medium transition-colors duration-200 relative pl-0 lg:pl-4 py-2.5 px-3 lg:px-0 group shrink-0 snap-align-start`}
              >
                {activeTab === service.id && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute left-0 bottom-0 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 h-0.5 w-full lg:h-5 lg:w-1 bg-white rounded-full"
                  />
                )}
                <span
                  className={`relative z-10 inline-block transition-colors duration-200 ${activeTab === service.id ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                >
                  {service.label}
                </span>
              </button>
            ))}
          </div>

          {/* Right Column: Content */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {services.map((service) => (
                service.id === activeTab && (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    className="space-y-10"
                  >
                    <div className="flex items-center justify-start w-full mb-8 relative group/card-area">
                      <a
                        href={service.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => prefetchPage(service.id)}
                        className="relative w-full block cursor-pointer group/card-link"
                      >
                        <TiltedCard
                          imageSrc={isMobile || !service.video ? service.image : undefined}
                          videoSrc={isMobile ? undefined : service.video}
                          altText={service.label}
                          captionText={service.tagline}
                          containerHeight="auto"
                          containerWidth="100%"
                          imageHeight="auto"
                          imageWidth="100%"
                          rotateAmplitude={4}
                          scaleOnHover={1.01}
                          showTooltip={false}
                          displayOverlayContent={true}
                          mediaClassName={service.id === 'talent' ? 'scale-[1.2]' : ''}
                          overlayContent={
                            <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden group pointer-events-none">
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
                              <div className="absolute bottom-0 left-0 p-6 md:p-10 z-20 w-full flex flex-col items-start">
                                <span className="text-xs font-mono text-zinc-400 mb-2">
                                  {service.tagline}
                                </span>
                                <h3 className="text-2xl md:text-4xl lg:text-5xl font-semibold mb-3 tracking-tight text-white">
                                  {service.label}
                                </h3>
                                <div className="h-0.5 w-12 bg-white/40 rounded-full" />
                              </div>
                            </div>
                          }
                        />
                      </a>
                    </div>

                    <div className="max-w-3xl text-left space-y-4">
                      <p className="text-base md:text-lg text-zinc-400 leading-relaxed font-normal">
                        {service.description}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 pt-4">
                      {service.cards.map((card, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.08 + 0.2 }}
                          className="bg-zinc-950 border border-white/10 p-6 md:p-8 rounded-xl transition-colors duration-200 group relative overflow-hidden hover:border-white/20"
                        >
                          <div className="mb-6 relative z-10">
                            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300">
                              <card.icon className="w-5 h-5" />
                            </div>
                          </div>

                          <h4 className="text-lg font-medium mb-2 tracking-tight relative z-10 text-white">
                            {card.title}
                          </h4>
                          <p className="text-zinc-400 leading-relaxed text-sm relative z-10">
                            {card.text}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

