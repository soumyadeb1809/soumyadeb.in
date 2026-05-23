import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface ShelfEntry {
  title: string;
  url: string;
  type: "article" | "video" | "book" | "podcast";
  date: string; // YYYY-MM-DD
  note?: string; // body content from markdown
  slug: string; // filename without extension
}

const SHELF_DIR = path.join(process.cwd(), "content/shelf");

export function getShelfEntries(): ShelfEntry[] {
  try {
    if (!fs.existsSync(SHELF_DIR)) {
      return [];
    }

    const filenames = fs.readdirSync(SHELF_DIR);
    
    const entries = filenames
      .filter((filename) => filename.endsWith(".md"))
      .map((filename) => {
        const slug = filename.replace(/\.md$/, "");
        const filePath = path.join(SHELF_DIR, filename);
        const fileContents = fs.readFileSync(filePath, "utf8");
        
        const { data, content } = matter(fileContents);
        
        return {
          slug,
          title: data.title || "",
          url: data.url || "",
          type: data.type || "article",
          date: data.date || "",
          note: content.trim(),
        } as ShelfEntry;
      });

    // Sort by date descending (newest first)
    return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error("Error reading shelf entries:", error);
    return [];
  }
}

export interface GroupedShelfEntries {
  [year: string]: ShelfEntry[];
}

export function getGroupedShelfEntries(entries: ShelfEntry[]): GroupedShelfEntries {
  const grouped: GroupedShelfEntries = {};
  
  entries.forEach((entry) => {
    let year = "Unknown";
    if (entry.date) {
      const parsedDate = new Date(entry.date);
      if (!isNaN(parsedDate.getTime())) {
        year = parsedDate.getFullYear().toString();
      }
    }
    
    if (!grouped[year]) {
      grouped[year] = [];
    }
    
    grouped[year].push(entry);
  });

  return grouped;
}
