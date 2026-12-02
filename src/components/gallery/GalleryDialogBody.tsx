import Link from "next/link";
import type { PostMetadata } from "@/types/blog";
import type { ProjectId } from "./types";
import { about, experiences, projects, skillGroups, type DialogId } from "./content";
import CollaborateForm from "./CollaborateForm";
import styles from "./dialog.module.css";

interface GalleryDialogBodyProps {
  id: DialogId;
  posts: PostMetadata[];
}

function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className={styles.tags} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.tag}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectBody({ id }: { id: ProjectId }) {
  const project = projects[id];

  return (
    <>
      {project.badge && <p className={styles.badge}>{project.badge}</p>}
      <p className={styles.lead}>{project.description}</p>
      {project.highlights && (
        <ol className={styles.highlights}>
          {project.highlights.map((item, index) => (
            <li key={item}>
              <span aria-hidden="true" className={styles.number}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      )}
      <h3 className={styles.subheading}>Materials</h3>
      <TagList items={project.tech} label="Technologies used" />
    </>
  );
}

function AboutBody() {
  return (
    <p className={styles.lead}>
      {about.map((run, index) => {
        if (!run.emphasis) return run.text;
        return (
          <span key={index} className={run.emphasis === "accent" ? styles.accent : styles.strong}>
            {run.text}
          </span>
        );
      })}
    </p>
  );
}

function ExperienceBody() {
  return (
    <ol className={styles.timeline}>
      {experiences.map((job) => (
        <li key={`${job.company}-${job.period}`} data-current={job.current || undefined}>
          <h3 className={styles.itemTitle}>
            {job.title}
            {job.current && <span className={styles.badge}>Current</span>}
          </h3>
          <p className={styles.meta}>
            <span className={styles.strong}>{job.company}</span> / {job.period}
          </p>
          <p className={styles.text}>{job.focus}</p>
        </li>
      ))}
    </ol>
  );
}

function SkillsBody() {
  return (
    <>
      <p className={styles.lead}>Technologies I work with daily</p>
      <div className={styles.groups}>
        {skillGroups.map((group) => (
          <section key={group.title} className={styles.group}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <TagList items={group.skills} label={group.title} />
          </section>
        ))}
      </div>
    </>
  );
}

// Post dates are date-only strings, so format them in UTC to keep the day stable.
const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function ArticlesBody({ posts }: { posts: PostMetadata[] }) {
  return (
    <>
      {posts.length === 0 ? (
        <p className={styles.lead}>No articles yet.</p>
      ) : (
        <ul className={styles.articles}>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className={styles.article}>
                <span className={styles.meta}>
                  {[post.category, dateFormat.format(new Date(post.date)), post.readTime]
                    .filter(Boolean)
                    .join(" / ")}
                </span>
                <span className={styles.itemTitle}>{post.title}</span>
                <span className={styles.text}>{post.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link href="/blog" className={styles.button}>
        All articles
      </Link>
    </>
  );
}

/** The text of a catalogue entry; the plate is printed on the facing page. */
export default function GalleryDialogBody({ id, posts }: GalleryDialogBodyProps) {
  switch (id) {
    case "about":
      return <AboutBody />;
    case "experience":
      return <ExperienceBody />;
    case "skills":
      return <SkillsBody />;
    case "articles":
      return <ArticlesBody posts={posts} />;
    case "collaborate":
      return <CollaborateForm />;
    default:
      return <ProjectBody id={id} />;
  }
}
