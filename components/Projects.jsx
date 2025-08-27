'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Eye, Filter } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  
  const filters = ['All', 'Web App', 'Mobile App', 'UI/UX', 'E-commerce']
  
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A modern e-commerce platform built with Next.js, featuring real-time inventory, payment processing, and admin dashboard.',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1577375870519-0a9fdb747f51?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxkZXZlbG9wZXIlMjB0ZWNofGVufDB8fHx8MTc1NjI4MzUwMnww&ixlib=rb-4.1.0&q=85',
      technologies: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind CSS'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates, team collaboration features, and analytics dashboard.',
      category: 'Web App',
      image: 'https://images.unsplash.com/photo-1584949091598-c31daaaa4aa9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxkZXZlbG9wZXIlMjB0ZWNofGVufDB8fHx8MTc1NjI4MzUwMnww&ixlib=rb-4.1.0&q=85',
      technologies: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 3,
      title: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication, transaction history, and budget tracking features.',
      category: 'Mobile App',
      image: 'https://images.unsplash.com/photo-1632255659350-44e0efe04b3f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxwb3J0Zm9saW8lMjBwcm9mZXNzaW9uYWx8ZW58MHx8fHwxNzU2MjgzNDk1fDA&ixlib=rb-4.1.0&q=85',
      technologies: ['React Native', 'Firebase', 'Biometrics', 'Redux'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 4,
      title: 'Design System',
      description: 'Comprehensive design system and component library for a fintech startup, including documentation and Figma assets.',
      category: 'UI/UX',
      image: 'https://images.unsplash.com/photo-1577375870519-0a9fdb747f51?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxkZXZlbG9wZXIlMjB0ZWNofGVufDB8fHx8MTc1NjI4MzUwMnww&ixlib=rb-4.1.0&q=85',
      technologies: ['Figma', 'Storybook', 'React', 'Design Tokens'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 5,
      title: 'SaaS Analytics Platform',
      description: 'Advanced analytics platform for SaaS companies with real-time dashboards, custom reports, and API integrations.',
      category: 'Web App',
      image: 'https://images.unsplash.com/photo-1584949091598-c31daaaa4aa9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxkZXZlbG9wZXIlMjB0ZWNofGVufDB8fHx8MTc1NjI4MzUwMnww&ixlib=rb-4.1.0&q=85',
      technologies: ['Vue.js', 'D3.js', 'Python', 'Docker'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 6,
      title: 'Restaurant Ordering System',
      description: 'Complete restaurant ordering system with QR code menus, online ordering, payment processing, and kitchen management.',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1632255659350-44e0efe04b3f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxwb3J0Zm9saW8lMjBwcm9mZXNzaW9uYWx8ZW58MHx8fHwxNzU2MjgzNDk1fDA&ixlib=rb-4.1.0&q=85',
      technologies: ['Next.js', 'PayPal', 'MongoDB', 'PWA'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    }
  ]

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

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

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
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
    <section id="projects" className="section-padding bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A showcase of my recent work, demonstrating expertise in modern web technologies 
              and creative problem-solving.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                onClick={() => setActiveFilter(filter)}
                className={`transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-portfolio-primary to-portfolio-secondary hover-glow'
                    : 'hover:border-portfolio-primary hover:text-portfolio-primary'
                }`}
              >
                <Filter className="w-4 h-4 mr-2" />
                {filter}
              </Button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={containerVariants}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  layout
                  className="group"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full overflow-hidden hover:shadow-glow-lg transition-all duration-300 border-2 hover:border-portfolio-primary/20 bg-card/80 backdrop-blur-sm">
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                        <motion.a
                          href={project.liveUrl}
                          className="p-2 bg-white rounded-full text-black hover:bg-portfolio-primary hover:text-white transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <ExternalLink className="h-5 w-5" />
                        </motion.a>
                        <motion.a
                          href={project.githubUrl}
                          className="p-2 bg-white rounded-full text-black hover:bg-portfolio-primary hover:text-white transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Github className="h-5 w-5" />
                        </motion.a>
                      </div>

                      {/* Featured Badge */}
                      {project.featured && (
                        <div className="absolute top-4 left-4">
                          <span className="bg-gradient-to-r from-portfolio-primary to-portfolio-secondary text-white px-3 py-1 rounded-full text-xs font-medium">
                            Featured
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold group-hover:text-portfolio-primary transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-portfolio-primary/10 text-portfolio-primary rounded text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* CTA */}
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <Button 
              variant="outline"
              size="lg"
              className="hover:border-portfolio-primary hover:text-portfolio-primary hover-glow"
            >
              <Github className="mr-2 h-5 w-5" />
              View All Projects on GitHub
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects