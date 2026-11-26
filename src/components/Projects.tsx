import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';


export function Projects() {
  const [filter, setFilter] = useState('all');

 const projects = [
  {
    title: "Collaborative Work Management Platform",
    category: "fullstack",
    description:
      "A full-stack project and team management application with secure authentication, role-based access control, workspaces, invitations, task assignment, progress tracking, and separate administrator, project manager, and developer dashboards.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "TypeScript", "Vite", "Express.js", "MySQL"],
    githubLink: "https://github.com/Yaya1200/collaborative_work_management",
    liveLink: "https://collaborativeworkmanagement-psi.vercel.app/login",
  },
  {
    title: "SysNext – System Management Platform",
    category: "fullstack",
    description:
      "A web-based system management application featuring user registration, authentication, Supabase database integration, and an analytics dashboard for managing and visualizing system data.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "TypeScript", "Supabase"],
    githubLink: "https://github.com/Yaya1200/sysnext",
    liveLink: "https://sysnext-weld.vercel.app/",
  },
  {
    title: "Mini Multi-Tenant Property Listing Platform",
    category: "fullstack",
    description:
      "A multi-tenant property platform with JWT authentication, role-based access, property publishing, image uploads, search and filtering, favorites, owner contact, analytics, and an administrative dashboard.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "Supabase"],
    githubLink: "https://github.com/Yaya1200/Mini-property-listing-platform",
    liveLink: "https://mini-property-listing-platform-eight.vercel.app",
  },
  {
    title: "Helpdesk Ticket Management System",
    category: "fullstack",
    description:
      "An employee support system with JWT authentication, role-based access, ticket workflows, assignments, priorities, comments, activity tracking, filtering, and dedicated manager, technical staff, and employee dashboards.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    githubLink: "https://github.com/Yaya1200/helpdesk-ticket-system",
    liveLink: "https://helpdesk-ticket-system-psi.vercel.app",
  },
  {
    title: "Mini E-commerce Application",
    category: "web",
    description:
      "A responsive e-commerce application for browsing products, managing a shopping cart, and maintaining products through a streamlined React interface.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "JavaScript", "Vite"],
    githubLink: "https://github.com/Yaya1200/My-Mini-E-commerce-App",
    liveLink: "https://my-mini-e-commerce-app.vercel.app",
  },
  {
    title: "Planner – Notes Management Application",
    category: "fullstack",
    description:
      "A full-stack notes application with a notes interface, API endpoints for creating and retrieving notes, server-side Supabase integration, persistent database storage, and sample-note fallback.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "TypeScript", "Supabase"],
    githubLink: "https://github.com/Yaya1200/planner",
    liveLink: "https://planner-teal-iota.vercel.app",
  },
];

  const categories = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full Stack" },
  { id: "web", label: "Web Apps" },
];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-slate-950" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A selection of full-stack applications across project management, system analytics, property listings, support workflows, e-commerce, and notes.
          </p>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === category.id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50'
                  : 'bg-slate-800/50 text-slate-300 border border-slate-700 hover:border-cyan-500'
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

     
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                      
                    <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="group relative"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Card */}
            <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden group-hover:border-cyan-500/50 transition-all">
              
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60" />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-slate-900/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-slate-700 rounded-full text-white hover:bg-slate-600 transition-colors"
                    aria-label={`Open live demo for ${project.title}`}
                  >
                    <ExternalLink size={20} />
                  </a>
                )}
                
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-slate-700 rounded-full text-white hover:bg-slate-600 transition-colors"
                  aria-label={`Open GitHub for ${project.title}`}
                >
                  <Github size={20} />
                </a>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-slate-700/50 text-cyan-400 text-xs rounded-full border border-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
