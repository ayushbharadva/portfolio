export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
