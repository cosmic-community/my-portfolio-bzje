import SkillCard from '@/components/SkillCard';
import { getSkills, getMetafieldValue } from '@/lib/cosmic';
import { Skill } from '@/types';

export const metadata = {
  title: 'Skills | My Portfolio',
};

export default async function SkillsPage() {
  const skills = await getSkills();

  const grouped: Record<string, Skill[]> = {};
  skills.forEach((skill) => {
    const category = getMetafieldValue(skill.metadata?.category) || 'Other';
    if (!grouped[category]) grouped[category] = [];
    const catArray = grouped[category];
    if (catArray) catArray.push(skill);
  });

  const categories = Object.keys(grouped).sort();

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold mb-4">
            My <span className="gradient-text">Skills</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {skills.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500">No skills available yet.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {categories.map((category) => {
              const categorySkills = grouped[category];
              if (!categorySkills || categorySkills.length === 0) return null;

              return (
                <div key={category}>
                  <h2 className="text-2xl font-bold mb-6 inline-block pb-2 border-b-4 border-indigo-500">
                    {category}
                  </h2>
                  <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {categorySkills.map((skill) => (
                      <SkillCard key={skill.id} skill={skill} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}