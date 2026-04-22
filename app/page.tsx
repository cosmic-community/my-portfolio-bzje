import Link from 'next/link';
import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';
import SkillCard from '@/components/SkillCard';
import ExperienceCard from '@/components/ExperienceCard';
import { getFeaturedProjects, getSkills, getWorkExperience } from '@/lib/cosmic';

export default async function HomePage() {
  const [featuredProjects, skills, experience] = await Promise.all([
    getFeaturedProjects(),
    getSkills(),
    getWorkExperience(),
  ]);

  const displayProjects = featuredProjects.slice(0, 3);
  const topSkills = skills.slice(0, 8);
  const recentExperience = experience.slice(0, 2);

  return (
    <>
      <Hero />

      {displayProjects.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl font-bold mb-2">Featured Projects</h2>
                <p className="text-gray-600">Some of my recent work</p>
              </div>
              <Link
                href="/projects"
                className="hidden sm:block text-indigo-600 font-semibold hover:text-indigo-700"
              >
                View all →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {topSkills.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-2">Skills & Expertise</h2>
              <p className="text-gray-600">Technologies I work with</p>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {topSkills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
            {skills.length > 8 && (
              <div className="text-center mt-10">
                <Link
                  href="/skills"
                  className="inline-block text-indigo-600 font-semibold hover:text-indigo-700"
                >
                  See all skills →
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {recentExperience.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-2">Recent Experience</h2>
              <p className="text-gray-600">My professional journey</p>
            </div>
            <div>
              {recentExperience.map((exp) => (
                <ExperienceCard key={exp.id} experience={exp} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                href="/experience"
                className="inline-block text-indigo-600 font-semibold hover:text-indigo-700"
              >
                Full experience →
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="gradient-bg rounded-3xl p-12 text-white shadow-2xl">
            <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
            <p className="text-xl mb-8 opacity-90">
              Have a project in mind? I'd love to hear about it.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-indigo-600 font-bold rounded-full hover:bg-gray-100 transition-colors"
            >
              Get in Touch →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}