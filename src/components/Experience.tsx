import { motion } from 'motion/react';
import { BriefcaseBusiness, CalendarDays, GraduationCap, MapPin } from 'lucide-react';

const experience = [
  {
    role: 'Full Stack Engineer Intern',
    organization: 'Pixel Addis Solutions',
    type: 'Internship',
    location: 'Addis Ababa, Ethiopia · On-site',
    period: 'October 2026 – Present',
    description:
      'Contributing to software development and building practical experience in full-stack engineering.',
  },
  {
    role: 'Full Stack Engineer Intern',
    organization: 'SysNet Technologies PLC',
    type: 'Internship',
    location: 'Addis Ababa, Ethiopia · On-site',
    period: 'July 2026 – October 2026',
    description:
      'Gained hands-on industry experience in full-stack software development.',
  },
  {
    role: 'Back End Developer Intern',
    organization: 'Syntecxhub',
    type: 'Internship',
    location: 'Remote · Bhubaneswar, Odisha, India',
    period: 'November 2025 – July 2026',
    description:
      'Worked in a remote internship and gained practical experience in backend development.',
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-slate-950" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Experience & Education
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            My professional journey and academic background
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                <BriefcaseBusiness className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-bold text-white">Professional Experience</h3>
            </div>

            <div className="space-y-5">
              {experience.map((item, index) => (
                <motion.article
                  key={`${item.organization}-${item.period}`}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl hover:border-cyan-500/50 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                    <div>
                      <h4 className="text-xl font-semibold text-white">{item.role}</h4>
                      <p className="text-cyan-400 font-medium">
                        {item.organization} <span className="text-slate-500">·</span> {item.type}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm text-slate-400 whitespace-nowrap">
                      <CalendarDays size={16} className="text-cyan-400" />
                      {item.period}
                    </span>
                  </div>
                  <p className="flex items-center gap-2 text-sm text-slate-400 mb-3">
                    <MapPin size={16} className="text-cyan-400" />
                    {item.location}
                  </p>
                  <p className="text-slate-300 leading-relaxed">{item.description}</p>
                </motion.article>
              ))}
            </div>
          </div>

          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                <GraduationCap className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>

            <article className="p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl hover:border-cyan-500/50 transition-all">
              <h4 className="text-xl font-semibold text-white mb-1">Computer Science Student</h4>
              <p className="text-cyan-400 font-medium mb-4">
                Addis Ababa University <span className="text-slate-500">·</span> Full-time
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-400 mb-2">
                <MapPin size={16} className="text-cyan-400" />
                Addis Ababa, Ethiopia · On-site
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                <CalendarDays size={16} className="text-cyan-400" />
                December 2023 – Present
              </p>
              <p className="text-slate-300 leading-relaxed">
                Pursuing a Bachelor's degree in Computer Science, with a focus on software engineering,
                programming, and technology.
              </p>
            </article>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
