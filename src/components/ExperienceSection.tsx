import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Full Stack Developer",
      company: "dataflare",
      location: "Hyderabad, Telangana",
      period: "Jul 2024 - Present",
      description:
        "Designed and implemented high-performance data processing and access control systems using modern C++ (C++20 coroutines, templates, STL) and Seastar framework, significantly improving performance and scalability across distributed environments. Delivered secure cloud storage integrations and a ReactJS-based dashboard for seamless data management.",

      achievements: [
        "Reduced data retrieval latency by 30% through optimized concurrency and memory usage in a scalable C++ data management system",
        "Cut processing time by 40% by building transformation pipelines with Apache Arrow, enabling scalable data forking and merging",
        "Enabled fine-grained dataset permissions with a regex-based access control system integrated with LDAP using C++11 regex and multithreading",
        "Developed secure AWS S3 and GCS integrations via custom HMAC-signed REST APIs for encrypted, authenticated cross-platform data handling",
        "Built a ReactJS dashboard with dynamic routing, Redux caching, Service Worker offline support, and IndexedDB-based background sync",
        "Deployed production system via NGINX with SSL, caching, and optimized reverse proxy configurations",
      ],

      technologies: [
        "React",
        "C++",
        "Seastar",
        "Apache Arrow",
        "LDAP",
        "AWS",
        "REST APIs",
      ],
    },
    {
      title: "Software Engineer Intern",
      company: "Dataflare",
      location: "Hyderabad, Telangana",
      period: "Jan 2024 - Jul 2024",
      description:
        "Developed and integrated a lightweight C++ REST API backend with an interactive React-based frontend for internal tools, enabling dynamic access policy management and a seamless user experience.",

      achievements: [
        "Built a lightweight C++ REST API backend using Crow C++ for internal tools",
        "Developed a ReactFlow-based visual interface for managing data-level access policies with hierarchical 'memberof' support",
        "Implemented policy inheritance across user groups and sub-users with automatic restriction enforcement",
        "Created responsive React components using Tailwind CSS, Framer Motion, and integrated APIs with Axios",
        "Configured React Router and contributed to Redux state management",
      ],

      technologies: [
        "React",
        "Javascript",
        "Html",
        "CSS",
        "C++",
        "ReactJS",
        "ReactFlow",
        "Redux",
        "Routing",
      ],
    },
    {
      title: "Web Developer Intern",
      company: "Celebal Technologies",
      location: "Jaipur, Rajasthan",
      period: "May 2023 - Jul 2023",
      description:
        "Contributed as a Frontend Developer Intern in a team of five, building a dynamic tour and travel web application using the MERN stack, with real-time booking capabilities and integrated digital ticket verification.",
      achievements: [
        "Implemented seamless frontend-backend API integration for real-time ticket booking and user interactions",
        "Integrated QR code generation for digital tickets",
        "Built a scanner application using the qr-scanner library to verify bookings via camera-based scanning",
      ],
      technologies: [
        "ReactJS",
        "NodeJS",
        "Express.js",
        "MongoDB",
        "Jest",
        "REST APIs",
        "QR Code Integration",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-secondary/20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A journey of growth, learning, and delivering impactful solutions
            across diverse projects and teams.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card
              key={exp.title + exp.company}
              className="glass-card border-primary/20 hover:border-primary/40 transition-all duration-500 hover:scale-[1.02]"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl font-bold text-primary mb-2">
                      {exp.title}
                    </CardTitle>
                    <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Building className="h-4 w-4" />
                        <span className="font-medium">{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>

                <div>
                  <h4 className="font-semibold mb-3 text-foreground">
                    Key Achievements:
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li
                        key={achIndex}
                        className="flex items-start gap-2 text-muted-foreground"
                      >
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-foreground">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="border-accent/30 text-accent hover:bg-accent/10 transition-colors duration-300"
                        style={{ animationDelay: `${techIndex * 0.05}s` }}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
