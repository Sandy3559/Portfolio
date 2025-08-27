'use client'

import { motion } from 'framer-motion'
import { Code, Palette, Rocket, Users, Award, Coffee } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const About = () => {
  const stats = [
    { icon: Code, number: '50+', label: 'Projects Completed' },
    { icon: Users, number: '30+', label: 'Happy Clients' },
    { icon: Award, number: '5+', label: 'Years Experience' },
    { icon: Coffee, number: '1000+', label: 'Cups of Coffee' },
  ]

  const skills = [
    { name: 'React & Next.js', level: 95 },
    { name: 'JavaScript/TypeScript', level: 90 },
    { name: 'Node.js & Express', level: 85 },
    { name: 'UI/UX Design', level: 80 },
    { name: 'MongoDB & PostgreSQL', level: 85 },
    { name: 'Python & AI/ML', level: 75 },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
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
    <section id="about" className="section-padding bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Passionate developer with a love for creating innovative solutions and beautiful user experiences.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image & Stats */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-portfolio-primary/20 to-portfolio-secondary/20 rounded-2xl transform -rotate-6 group-hover:-rotate-3 transition-transform duration-300" />
                <div className="relative bg-card rounded-2xl overflow-hidden shadow-xl hover:shadow-glow-lg transition-all duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1584949091598-c31daaaa4aa9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxkZXZlbG9wZXIlMjB0ZWNofGVufDB8fHx8MTc1NjI4MzUwMnww&ixlib=rb-4.1.0&q=85"
                    alt="About Me"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map(({ icon: Icon, number, label }, index) => (
                  <motion.div
                    key={label}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center p-4 rounded-lg bg-card shadow-md hover:shadow-glow transition-all duration-300"
                  >
                    <Icon className="h-8 w-8 text-portfolio-primary mx-auto mb-2" />
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 200 }}
                      viewport={{ once: true }}
                      className="text-2xl font-bold gradient-text"
                    >
                      {number}
                    </motion.div>
                    <p className="text-sm text-muted-foreground">{label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Side - About Content & Skills */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold">
                  I'm a <span className="gradient-text">Creative Developer</span> 
                  <br />based in San Francisco
                </h3>
                
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    {/* INSERT YOUR DETAILED BIO HERE */}
                    I'm a passionate full-stack developer with over 5 years of experience creating 
                    digital experiences that combine beautiful design with powerful functionality. 
                    My journey started with a curiosity about how things work, which led me to 
                    explore the exciting world of web development.
                  </p>
                  
                  <p>
                    I specialize in modern JavaScript frameworks, particularly React and Next.js, 
                    and I love working on projects that challenge me to think creatively and solve 
                    complex problems. Whether it's building responsive web applications or designing 
                    intuitive user interfaces, I'm always eager to learn new technologies and 
                    push the boundaries of what's possible.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'AWS'].map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 bg-portfolio-primary/10 text-portfolio-primary rounded-full text-sm font-medium hover-glow"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-6">
                <h4 className="text-xl font-semibold">Skills & Expertise</h4>
                <div className="space-y-4">
                  {skills.map(({ name, level }, index) => (
                    <motion.div
                      key={name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{name}</span>
                        <span className="text-sm text-muted-foreground">{level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${level}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 1, ease: "easeOut" }}
                          viewport={{ once: true }}
                          className="h-full bg-gradient-to-r from-portfolio-primary to-portfolio-secondary rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About