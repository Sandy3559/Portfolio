/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
      './pages/**/*.{js,jsx}',
      './components/**/*.{js,jsx}',
      './app/**/*.{js,jsx}',
      './src/**/*.{js,jsx}',
    ],
    prefix: "",
    theme: {
        container: {
                center: true,
                padding: '2rem',
                screens: {
                        '2xl': '1400px'
                }
        },
        extend: {
                colors: {
                        border: 'hsl(var(--border))',
                        input: 'hsl(var(--input))',
                        ring: 'hsl(var(--ring))',
                        background: 'hsl(var(--background))',
                        foreground: 'hsl(var(--foreground))',
                        primary: {
                                DEFAULT: 'hsl(var(--primary))',
                                foreground: 'hsl(var(--primary-foreground))'
                        },
                        secondary: {
                                DEFAULT: 'hsl(var(--secondary))',
                                foreground: 'hsl(var(--secondary-foreground))'
                        },
                        destructive: {
                                DEFAULT: 'hsl(var(--destructive))',
                                foreground: 'hsl(var(--destructive-foreground))'
                        },
                        muted: {
                                DEFAULT: 'hsl(var(--muted))',
                                foreground: 'hsl(var(--muted-foreground))'
                        },
                        accent: {
                                DEFAULT: 'hsl(var(--accent))',
                                foreground: 'hsl(var(--accent-foreground))'
                        },
                        popover: {
                                DEFAULT: 'hsl(var(--popover))',
                                foreground: 'hsl(var(--popover-foreground))'
                        },
                        card: {
                                DEFAULT: 'hsl(var(--card))',
                                foreground: 'hsl(var(--card-foreground))'
                        },
                        chart: {
                                '1': 'hsl(var(--chart-1))',
                                '2': 'hsl(var(--chart-2))',
                                '3': 'hsl(var(--chart-3))',
                                '4': 'hsl(var(--chart-4))',
                                '5': 'hsl(var(--chart-5))'
                        },
                        sidebar: {
                                DEFAULT: 'hsl(var(--sidebar-background))',
                                foreground: 'hsl(var(--sidebar-foreground))',
                                primary: 'hsl(var(--sidebar-primary))',
                                'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
                                accent: 'hsl(var(--sidebar-accent))',
                                'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
                                border: 'hsl(var(--sidebar-border))',
                                ring: 'hsl(var(--sidebar-ring))'
                        },
                        // UNIQUE COLORS FOR PORTFOLIO
                        'portfolio-primary': 'hsl(var(--portfolio-primary))',
                        'portfolio-secondary': 'hsl(var(--portfolio-secondary))',
                        'portfolio-accent': 'hsl(var(--portfolio-accent))',
                        'gradient-from': 'hsl(var(--gradient-from))',
                        'gradient-to': 'hsl(var(--gradient-to))',
                },
                borderRadius: {
                        lg: 'var(--radius)',
                        md: 'calc(var(--radius) - 2px)',
                        sm: 'calc(var(--radius) - 4px)'
                },
                keyframes: {
                        'accordion-down': {
                                from: {
                                        height: '0'
                                },
                                to: {
                                        height: 'var(--radix-accordion-content-height)'
                                }
                        },
                        'accordion-up': {
                                from: {
                                        height: 'var(--radix-accordion-content-height)'
                                },
                                to: {
                                        height: '0'
                                }
                        },
                        // UNIQUE ANIMATIONS
                        'float': {
                                '0%, 100%': { transform: 'translateY(0px)' },
                                '50%': { transform: 'translateY(-20px)' },
                        },
                        'slide-in-left': {
                                '0%': { transform: 'translateX(-100px)', opacity: '0' },
                                '100%': { transform: 'translateX(0)', opacity: '1' },
                        },
                        'slide-in-right': {
                                '0%': { transform: 'translateX(100px)', opacity: '0' },
                                '100%': { transform: 'translateX(0)', opacity: '1' },
                        },
                        'gradient-x': {
                                '0%, 100%': {
                                        'background-size': '200% 200%',
                                        'background-position': 'left center'
                                },
                                '50%': {
                                        'background-size': '200% 200%',
                                        'background-position': 'right center'
                                }
                        },
                        'bounce-slow': {
                                '0%, 100%': {
                                        transform: 'translateY(-5%)',
                                        'animation-timing-function': 'cubic-bezier(0.8, 0, 1, 1)'
                                },
                                '50%': {
                                        transform: 'translateY(0)',
                                        'animation-timing-function': 'cubic-bezier(0, 0, 0.2, 1)'
                                }
                        }
                },
                animation: {
                        'accordion-down': 'accordion-down 0.2s ease-out',
                        'accordion-up': 'accordion-up 0.2s ease-out',
                        'float': 'float 6s ease-in-out infinite',
                        'slide-in-left': 'slide-in-left 0.5s ease-out',
                        'slide-in-right': 'slide-in-right 0.5s ease-out',
                        'gradient-x': 'gradient-x 15s ease infinite',
                        'bounce-slow': 'bounce-slow 3s infinite',
                },
                // UNIQUE GRADIENTS & SHADOWS
                backgroundImage: {
                        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
                        'hero-pattern': "linear-gradient(135deg, rgba(67, 56, 202, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)",
                },
                boxShadow: {
                        'glow': '0 0 20px rgba(147, 51, 234, 0.3)',
                        'glow-lg': '0 0 30px rgba(147, 51, 234, 0.4)',
                        'card-hover': '0 10px 40px rgba(0, 0, 0, 0.1)',
                }
        }
    },
    plugins: [require("tailwindcss-animate")],
  }