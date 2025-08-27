'use client'

import { motion } from 'framer-motion'
import { Code, Palette, Smartphone, Globe, Database, Zap } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Modern, responsive websites built with cutting-edge technologies like React, Next.js, and Node.js.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance', 'Modern Frameworks']
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Cross-platform mobile applications with native performance and beautiful user interfaces.',
      features: ['React Native', 'iOS & Android', 'App Store Deployment', 'Push Notifications']
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'User-centered design solutions that combine aesthetics with functionality and usability.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems']
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Robust server-side solutions with scalable architecture and secure API development.',
      features: ['API Development', 'Database Design', 'Cloud Integration', 'Security Implementation']
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Speed optimization and performance tuning to ensure your applications run at peak efficiency.',
      features: ['Code Splitting', 'Caching Strategies', 'Bundle Optimization', 'CDN Integration']
    },
    {
      icon: Code,
      title: 'Consulting & Code Review',
      description: 'Technical consulting and code reviews to help improve your development processes and code quality.',
      features: ['Code Auditing', 'Architecture Review', 'Best Practices', 'Team Mentoring']
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div
            variants={cardVariants}
            className="text-center space-y-4"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              My <span className="gradient-text">Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              I offer a comprehensive range of development services to bring your ideas to life
              with modern technology and best practices.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
                className="group"
              >
                <Card className="h-full hover:shadow-glow-lg transition-all duration-300 border-2 hover:border-portfolio-primary/20 bg-card/50 backdrop-blur-sm">
                  <CardHeader className="space-y-4">
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-br from-portfolio-primary to-portfolio-secondary rounded-2xl flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all duration-300"
                      whileHover={{ 
                        rotate: 5,
                        scale: 1.1
                      }}
                    >
                      <service.icon className="h-8 w-8 text-white" />
                    </motion.div>
                    
                    <CardTitle className="text-xl font-bold group-hover:text-portfolio-primary transition-colors duration-300">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: (index * 0.1) + (featureIndex * 0.05) }}
                          viewport={{ once: true }}
                          className="flex items-center text-sm"
                        >
                          <motion.div
                            className="w-1.5 h-1.5 bg-portfolio-primary rounded-full mr-3"
                            whileHover={{ scale: 1.5 }}
                          />
                          <span className="text-muted-foreground">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            variants={cardVariants}
            className="text-center space-y-6 bg-gradient-to-r from-portfolio-primary/5 to-portfolio-secondary/5 rounded-3xl p-8 md:p-12"
          >
            <h3 className="text-2xl md:text-3xl font-bold">
              Ready to Start Your <span className="gradient-text">Project</span>?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Let's discuss how I can help bring your vision to life with cutting-edge technology 
              and creative solutions tailored to your needs.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-portfolio-primary to-portfolio-secondary text-white px-8 py-3 rounded-full font-medium hover-glow transition-all duration-300"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services