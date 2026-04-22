// app/projects/[slug]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject } from '@/lib/cosmic';
import { getMetafieldValue } from '@/lib/cosmic';

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const name = getMetafieldValue(project.metadata?.project_name) || project.title;
  const shortDesc = getMetafieldValue(project.metadata?.short_description);
  const fullDesc = getMetafieldValue(project.metadata?.full_description);
  const techStack = getMetafieldValue(project.metadata?.tech_stack);
  const liveUrl = getMetafieldValue(project.metadata?.live_url);
  const githubUrl = getMetafieldValue(project.metadata?.github_url);
  const image = project.metadata?.featured_image;
  const gallery = project.metadata?.gallery;

  const techs = techStack ? techStack.split(',').map((t) => t.trim()).filter(Boolean) : [];

  return (
    <article className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium mb-8"
        >
          ← Back to projects
        </Link>

        <header className="mb-10">
          <h1 className="text-5xl font-extrabold mb-4">{name}</h1>
          {shortDesc && <p className="text-xl text-gray-600">{shortDesc}</p>}

          <div className="flex flex-wrap gap-4 mt-6">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 gradient-bg text-white font-semibold rounded-full hover:opacity-90 transition-opacity"
              >
                🚀 View Live
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-colors"
              >
                💻 GitHub
              </a>
            )}
          </div>
        </header>

        {image && (
          <div className="rounded-2xl overflow-hidden shadow-2xl mb-12">
            <img
              src={`${image.imgix_url}?w=2000&h=1125&fit=crop&auto=format,compress`}
              alt={name}
              width="1000"
              height="563"
              className="w-full"
            />
          </div>
        )}

        {techs.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-3">
              {techs.map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-indigo-50 text-indigo-700 font-medium rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {fullDesc && (
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="text-2xl font-bold mb-4">About this project</h2>
            <div
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: fullDesc.replace(/\n/g, '<br />') }}
            />
          </div>
        )}

        {gallery && gallery.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Gallery</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {gallery.map((item, i) => (
                <div key={i} className="rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={`${item.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                    alt={`${name} screenshot ${i + 1}`}
                    width="600"
                    height="400"
                    className="w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}