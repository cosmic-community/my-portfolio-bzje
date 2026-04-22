import Link from 'next/link';
import { Project } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function ProjectCard({ project }: { project: Project }) {
  const name = getMetafieldValue(project.metadata?.project_name) || project.title;
  const description = getMetafieldValue(project.metadata?.short_description);
  const techStack = getMetafieldValue(project.metadata?.tech_stack);
  const image = project.metadata?.featured_image;
  const featured = project.metadata?.featured;

  const techs = techStack ? techStack.split(',').map((t) => t.trim()).filter(Boolean) : [];

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
        {image && (
          <div className="relative aspect-video overflow-hidden bg-gray-100">
            <img
              src={`${image.imgix_url}?w=1200&h=675&fit=crop&auto=format,compress`}
              alt={name}
              width="600"
              height="338"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {featured && (
              <div className="absolute top-4 right-4 px-3 py-1 gradient-bg text-white text-xs font-semibold rounded-full">
                ⭐ Featured
              </div>
            )}
          </div>
        )}
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-600 transition-colors">
            {name}
          </h3>
          {description && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
          )}
          {techs.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {techs.slice(0, 4).map((tech, i) => (
                <span
                  key={i}
                  className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-md"
                >
                  {tech}
                </span>
              ))}
              {techs.length > 4 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md">
                  +{techs.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}