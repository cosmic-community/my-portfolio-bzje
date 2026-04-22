import { WorkExperience } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function ExperienceCard({ experience }: { experience: WorkExperience }) {
  const company = getMetafieldValue(experience.metadata?.company_name) || experience.title;
  const title = getMetafieldValue(experience.metadata?.job_title);
  const location = getMetafieldValue(experience.metadata?.location);
  const startDate = getMetafieldValue(experience.metadata?.start_date);
  const endDate = getMetafieldValue(experience.metadata?.end_date);
  const current = experience.metadata?.current;
  const description = getMetafieldValue(experience.metadata?.description);
  const technologies = getMetafieldValue(experience.metadata?.technologies);
  const logo = experience.metadata?.company_logo;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const techs = technologies ? technologies.split(',').map((t) => t.trim()).filter(Boolean) : [];

  return (
    <div className="relative pl-8 pb-10 border-l-2 border-gray-200 last:pb-0">
      <div className="absolute -left-2 top-0 w-4 h-4 rounded-full gradient-bg ring-4 ring-white" />

      <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-start gap-4 mb-4">
          {logo && (
            <img
              src={`${logo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
              alt={company}
              width="64"
              height="64"
              className="w-16 h-16 rounded-lg object-contain bg-gray-50 p-2"
            />
          )}
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">{title}</h3>
            <p className="text-indigo-600 font-medium">{company}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-500">
              {location && <span>📍 {location}</span>}
              <span>
                {formatDate(startDate)} - {current ? 'Present' : formatDate(endDate)}
              </span>
            </div>
          </div>
          {current && (
            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
              Current
            </span>
          )}
        </div>

        {description && (
          <p className="text-gray-700 mb-4 whitespace-pre-wrap">{description}</p>
        )}

        {techs.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {techs.map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}