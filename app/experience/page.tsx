import ExperienceCard from '@/components/ExperienceCard';
import { getWorkExperience } from '@/lib/cosmic';

export const metadata = {
  title: 'Experience | My Portfolio',
};

export default async function ExperiencePage() {
  const experiences = await getWorkExperience();

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            My professional journey and the companies I've worked with
          </p>
        </div>

        {experiences.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500">No work experience available yet.</p>
          </div>
        ) : (
          <div>
            {experiences.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}