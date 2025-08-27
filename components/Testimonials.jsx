'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechStart',
      company: 'TechStart Inc.',
      image: 'https://images.unsplash.com/photo-1632255659350-44e0efe04b3f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxwb3J0Zm9saW8lMjBwcm9mZXNzaW9uYWx8ZW58MHx8fHwxNzU2MjgzNDk1fDA&ixlib=rb-4.1.0&q=85',
      content: "Alex delivered exceptional work on our e-commerce platform. His attention to detail and technical expertise exceeded our expectations. The project was completed on time and within budget.",
      rating: 5,
      project: 'E-Commerce Platform'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Product Manager',
      company: 'InnovateHub',
      image: 'https://images.unsplash.com/photo-1584949091598-c31daaaa4aa9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxkZXZlbG9wZXIlMjB0ZWNofGVufDB8fHx8MTc1NjI4MzUwMnww&ixlib=rb-4.1.0&q=85',
      content: "Working with Alex was a game-changer for our team. His innovative approach to solving complex problems and ability to translate business requirements into technical solutions is outstanding.",
      rating: 5,
      project: 'SaaS Dashboard'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Design Director',
      company: 'CreativeStudio',
      image: 'https://images.unsplash.com/photo-1577375870519-0a9fdb747f51?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxkZXZlbG9wZXIlMjB0ZWNofGVufDB8fHx8MTc1NjI4MzUwMnww&ixlib=rb-4.1.0&q=85',
      content: "Alex has an incredible eye for design and user experience. He perfectly balanced aesthetics with functionality in our mobile app. Highly recommend for any UI/UX project.",
      rating: 5,
      project: 'Mobile App Design'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="section-padding">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              What Clients <span className="gradient-text">Say</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Don't just take my word for it. Here's what some of my clients have to say about working with me.
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="glass-morphism border-2 border-portfolio-primary/10 hover:border-portfolio-primary/20 transition-all duration-300">
                  <CardContent className="p-8 md:p-12 text-center space-y-8">
                    {/* Quote Icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                      className="w-16 h-16 bg-gradient-to-br from-portfolio-primary to-portfolio-secondary rounded-full flex items-center justify-center mx-auto shadow-glow"
                    >
                      <Quote className="h-8 w-8 text-white" />
                    </motion.div>

                    {/* Rating */}
                    <div className="flex justify-center space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.4 + i * 0.1 }}
                        >
                          <Star
                            className={`h-5 w-5 ${
                              i < testimonials[currentTestimonial].rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </motion.div>
                      ))}
                    </div>

                    {/* Content */}
                    <blockquote className="text-lg md:text-xl text-foreground leading-relaxed font-medium">
                      "{testimonials[currentTestimonial].content}"
                    </blockquote>

                    {/* Client Info */}
                    <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                      <motion.img
                        src={testimonials[currentTestimonial].image}
                        alt={testimonials[currentTestimonial].name}
                        className="w-16 h-16 rounded-full object-cover shadow-lg"
                        whileHover={{ scale: 1.1 }}
                      />
                      <div className="text-center md:text-left">
                        <h4 className="font-semibold text-lg">
                          {testimonials[currentTestimonial].name}
                        </h4>
                        <p className="text-muted-foreground">
                          {testimonials[currentTestimonial].role}
                        </p>
                        <p className="text-portfolio-primary font-medium">
                          {testimonials[currentTestimonial].company}
                        </p>
                      </div>
                    </div>

                    {/* Project Badge */}
                    <div className="inline-block">
                      <span className="px-4 py-2 bg-portfolio-primary/10 text-portfolio-primary rounded-full text-sm font-medium">
                        Project: {testimonials[currentTestimonial].project}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-center space-x-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="hover:border-portfolio-primary hover:text-portfolio-primary hover-glow"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="hover:border-portfolio-primary hover:text-portfolio-primary hover-glow"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Indicators */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'bg-portfolio-primary scale-125'
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
          >
            {[
              { number: '100%', label: 'Client Satisfaction' },
              { number: '30+', label: 'Projects Delivered' },
              { number: '15+', label: 'Happy Clients' },
              { number: '24/7', label: 'Support Available' },
            ].map(({ number, label }, index) => (
              <motion.div
                key={label}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 200 }}
                className="text-center space-y-2"
              >
                <div className="text-2xl md:text-3xl font-bold gradient-text">
                  {number}
                </div>
                <p className="text-sm text-muted-foreground">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials