import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Eye, Target, Heart, Star, ChevronRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

const values = [
  {
    icon: <Star className="text-accent" size={28} />,
    title: "Academic Excellence",
    desc: "We hold every student to the highest academic standards, fostering a culture of curiosity, rigor, and intellectual achievement.",
  },
  {
    icon: <Heart className="text-accent" size={28} />,
    title: "Character & Integrity",
    desc: "Beyond grades, we shape young people of honesty, empathy, and moral courage — qualities that outlast any certificate.",
  },
  {
    icon: <Target className="text-accent" size={28} />,
    title: "Global Perspective",
    desc: "Our curriculum is internationally benchmarked, preparing students to compete and lead on the world stage with confidence.",
  },
  {
    icon: <Eye className="text-accent" size={28} />,
    title: "Innovation & Growth",
    desc: "We celebrate curiosity and creativity, giving students the tools to solve tomorrow's problems with today's education.",
  },
];

export default function About() {
  return (
    <div className="bg-background">
      {/* Page Hero */}
      <section className="relative pt-36 pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,#5AB8E8,transparent_60%)]" />
        </div>
        <div className="container mx-auto px-4 text-white relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Our Story</p>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 max-w-3xl leading-tight">
              A Legacy of Excellence in Kaduna
            </h1>
            <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
              Since 1998, Girau International School has stood as a beacon of world-class education in northern Nigeria — shaping generations of confident, compassionate, and capable leaders.
            </p>
            <div className="flex items-center gap-2 mt-6 text-sm text-white/60">
              <Link href="/"><span className="hover:text-white cursor-pointer">Home</span></Link>
              <ChevronRight size={14} />
              <span className="text-accent">About</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <div className="relative">
                <img
                  src="/images/library.png"
                  alt="Girau School Library"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-accent text-white p-8 w-48 h-48 flex flex-col items-center justify-center text-center">
                  <span className="text-4xl font-serif font-bold">25+</span>
                  <span className="text-xs uppercase tracking-widest font-semibold mt-1">Years of Excellence</span>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="pt-8 md:pt-0">
              <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">Who We Are</p>
              <h2 className="text-4xl font-serif font-bold text-primary mb-6 leading-tight">
                More Than a School — A Community of Achievers
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Founded in 1998, Girau International School was established with a singular conviction: that every Nigerian child deserves access to an education that is both globally competitive and culturally grounded. What began as a modest Nursery and Primary School has grown into one of the most respected educational institutions in Kaduna State.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our students benefit from small class sizes, qualified and passionate teachers, and a learning environment that encourages intellectual boldness. We partner with families to nurture the whole child — academic, social, emotional, and physical development working in harmony.
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-gray-100 pt-8">
                <div>
                  <div className="text-3xl font-serif font-bold text-primary mb-1">1,200+</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">Enrolled Students</div>
                </div>
                <div>
                  <div className="text-3xl font-serif font-bold text-primary mb-1">100%</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider font-medium">University Placement</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-primary text-white p-10"
            >
              <div className="w-12 h-1 bg-accent mb-6" />
              <h3 className="text-2xl font-serif font-bold mb-4">Our Mission</h3>
              <p className="text-white/80 leading-relaxed">
                To provide a transformative international education that equips every student with the knowledge, skills, and values to excel academically, contribute meaningfully to society, and lead with integrity in a rapidly changing world.
              </p>
            </motion.div>
            <motion.div
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-accent text-white p-10"
            >
              <div className="w-12 h-1 bg-white mb-6" />
              <h3 className="text-2xl font-serif font-bold mb-4">Our Vision</h3>
              <p className="text-white/80 leading-relaxed">
                To be the foremost institution of academic distinction in northern Nigeria — a school synonymous with excellence, innovation, and the relentless pursuit of human potential in every child who passes through our gates.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-accent font-bold uppercase tracking-widest text-sm mb-3">What We Stand For</p>
            <h2 className="text-4xl font-serif font-bold text-primary">Our Core Values</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 border border-gray-100 hover:border-accent/30 hover:shadow-lg transition-all group"
              >
                <div className="mb-5 p-3 bg-accent/10 inline-block">{v.icon}</div>
                <h4 className="text-lg font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors">{v.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-24 bg-primary text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <img
                src="/images/principal.png"
                alt="School Principal"
                className="w-full max-w-md mx-auto h-[500px] object-cover object-top"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <p className="text-accent font-bold uppercase tracking-widest text-sm mb-4">A Message From</p>
              <h2 className="text-4xl font-serif font-bold mb-2">The Principal</h2>
              <div className="w-12 h-1 bg-accent mb-8" />
              <p className="text-white/80 leading-relaxed mb-6 italic text-lg">
                "At Girau International School, we believe that education is not merely the transfer of knowledge — it is the awakening of the human spirit. Every child who walks through our gates carries infinite potential, and it is our sacred responsibility to honour that potential."
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                We have built an institution where academic rigour and human warmth coexist — where a student can solve a calculus problem and write a poem in the same afternoon, where sport is as valued as science, and where every teacher knows every student by name.
              </p>
              <div className="border-l-4 border-accent pl-6">
                <div className="font-serif font-bold text-xl">Dr. Amina Suleiman</div>
                <div className="text-white/60 text-sm uppercase tracking-wider mt-1">Principal, Girau International School</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50 text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">Ready to Join Our Community?</h2>
            <p className="text-gray-600 mb-8">Applications for the new academic year are now open. Take the first step toward a world-class education for your child.</p>
            <Link href="/admissions">
              <Button className="bg-accent hover:bg-accent/90 text-white rounded-none px-10 py-6 h-auto font-bold uppercase tracking-widest text-sm">
                Start Application
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
