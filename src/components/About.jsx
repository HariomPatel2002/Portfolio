import { motion } from 'framer-motion';
import { Coffee, Music, MapPin, Rocket } from 'lucide-react';
import { SectionLabel } from './ui/SectionLabel';

const stats = [
  { value: '2', label: 'Years Experience' },
  { value: '3', label: 'Featured Projects' },
  { value: '100%', label: 'Commitment' }
];

const funFacts = [
  { icon: Coffee, text: 'Coffee-driven developer' },
  { icon: Music, text: 'Built production applications' },
  { icon: MapPin, text: 'Based in Indore, India' },
  { icon: Rocket, text: 'B.Tech CSE • 2025' }
];

export const About = () => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-accent/30 shadow-[0_0_30px_rgba(139,92,246,0.15)]">
              <div className="aspect-square bg-surface-2 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-6xl">👨‍💻</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionLabel>About Me</SectionLabel>
            
            <h2 className="text-3xl font-bold text-white mt-4 mb-6">
              Passionate about building things that matter
            </h2>

            <div className="space-y-4 text-gray-400">
              <p>
                I'm a Full Stack Engineer with 2 years of experience designing and deploying scalable RESTful APIs, cloud-native microservices, and responsive web applications.
              </p>
              <p>
                I work across React.js, Next.js, Node.js, AWS, MySQL, MongoDB, Redis, and third-party integrations including Stripe, PayPal, Keycloak, and SendGrid.
              </p>
              <p>
                I love clean code, great UX and solving real problems.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10 py-6 border-y border-border">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {funFacts.map((fact, index) => (
                <div key={index} className="flex items-center gap-3 text-gray-400">
                  <fact.icon size={18} className="text-accent" />
                  <span className="text-sm">{fact.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};