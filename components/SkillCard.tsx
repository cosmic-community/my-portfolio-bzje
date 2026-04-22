import { Skill } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function SkillCard({ skill }: { skill: Skill }) {
  const name = getMetafieldValue(skill.metadata?.skill_name) || skill.title;
  const proficiency = getMetafieldValue(skill.metadata?.proficiency);
  const years = skill.metadata?.years_experience;
  const icon = skill.metadata?.icon;

  const proficiencyMap: Record<string, number> = {
    Beginner: 25,
    Intermediate: 50,
    Advanced: 75,
    Expert: 100,
  };

  const proficiencyPercent = proficiencyMap[proficiency] || 50;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-indigo-200">
      <div className="flex items-center gap-4 mb-4">
        {icon && (
          <img
            src={`${icon.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={name}
            width="60"
            height="60"
            className="w-12 h-12 object-contain"
          />
        )}
        <div className="flex-1">
          <h3 className="font-bold text-gray-900">{name}</h3>
          {proficiency && (
            <p className="text-xs text-gray-500">{proficiency}</p>
          )}
        </div>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-2 mb-3 overflow-hidden">
        <div
          className="gradient-bg h-full rounded-full transition-all duration-700"
          style={{ width: `${proficiencyPercent}%` }}
        />
      </div>

      {years !== undefined && years !== null && (
        <p className="text-xs text-gray-600">
          {years} {years === 1 ? 'year' : 'years'} experience
        </p>
      )}
    </div>
  );
}