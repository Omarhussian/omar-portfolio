import Gallery from "@/components/gallery/Gallery";
import {
  PROJECT_ORDER,
  about,
  experiences,
  projects,
  skillGroups,
} from "@/components/gallery/content";
import { getAllPosts } from "@/lib/mdx";

export default async function GalleryHome() {
  const posts = await getAllPosts();

  return (
    <main className="relative bg-[#F2F0E8]">
      <noscript>
        <p className="border-b-2 border-[#171816] bg-[#FAF9F4] px-4 py-3 text-sm text-[#171816]">
          The gallery needs JavaScript.{" "}
          <a href="/classic" className="font-bold text-[#173FAA] underline">
            Read the list view instead
          </a>
          .
        </p>
      </noscript>

      <Gallery posts={posts} />

      {/* Text version of the exhibits for crawlers and screen readers. No links
          here: they would be focusable but invisible. */}
      <div className="sr-only">
        <p>Omar Hussain, Senior Front-End Engineer</p>

        <h2>About</h2>
        <p>{about.map((run) => run.text).join("")}</p>

        <h2>Featured Projects</h2>
        {PROJECT_ORDER.map((id) => {
          const project = projects[id];
          return (
            <article key={id}>
              <h3>{project.title}</h3>
              <p>{project.category}</p>
              {project.badge && <p>{project.badge}</p>}
              <p>{project.description}</p>
              {project.highlights && (
                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <p>{project.tech.join(", ")}</p>
            </article>
          );
        })}

        <h2>Experience</h2>
        {experiences.map((job) => (
          <article key={`${job.company}-${job.period}`}>
            <h3>
              {job.title}, {job.company}
            </h3>
            <p>{job.period}</p>
            <p>{job.focus}</p>
          </article>
        ))}

        <h2>Skills</h2>
        {skillGroups.map((group) => (
          <p key={group.title}>
            {group.title}: {group.skills.join(", ")}
          </p>
        ))}
      </div>
    </main>
  );
}
