import { readdir, readFile } from "fs/promises";
import { join } from "path";
import matter from "gray-matter";
import layout from "@architect/views/layout/layout.mjs";

// Function to convert file name to a human-readable title
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

function convertToTitle(fileName) {
  return fileName
    .replace(/-/g, ' ') // Replace hyphens with spaces
    .replace(/_/g, ' ') // Replace underscores with spaces
    .replace(/\.md$/, '') // Remove the .md extension
    .replace(/\b\w/g, char => char.toUpperCase()); // Capitalize the first letter of each word
}

export async function handler(req) {
  // Define the file path of md files
  const filePath = join(
    new URL(".", import.meta.url).pathname,
    "node_modules",
    "@architect",
    "views",
    "projects",
  );

  function getSynopsis(markdown = "") {
    const clean = markdown
      .replace(/```[\s\S]*?```/g, "")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[#>*_`-]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!clean) {
      return "Tap in to explore the full brief, starter code, and references.";
    }

    return clean.length > 140 ? `${clean.slice(0, 137).trim()}…` : clean;
  }

  function buildCard({ title, fileName, imageUrl, synopsis, releaseYear, api, number }) {
    const hasImage = Boolean(imageUrl);
    const posterContent = hasImage
      ? `<img src="${imageUrl}" alt="${title} poster" loading="lazy">`
      : `<div class="placeholder-poster" role="img" aria-label="Coming soon placeholder for ${title}">
          <span>Coming Soon</span>
        </div>`;
    return `<style>.controls .control{display:none}.controls{gap:0}.sort-select{border:0;background:transparent;color:#121212;font:inherit;font-weight:800;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;padding:8px 24px 8px 0}</style><script>document.addEventListener('DOMContentLoaded',()=>{const sort=document.querySelector('.sort');if(!sort||sort.dataset.selectReady)return;sort.dataset.selectReady='true';const select=document.createElement('select');select.className='sort-select';select.innerHTML='<option value="year">SORT: RELEASE YEAR</option><option value="alpha">SORT: A–Z</option>';sort.replaceWith(select);const grid=document.querySelector('.movie-gallery');select.addEventListener('change',()=>{const cards=[...grid.querySelectorAll('.movie-card')];cards.sort((a,b)=>select.value==='alpha'?a.dataset.title.localeCompare(b.dataset.title,undefined,{numeric:true}):Number(b.dataset.year)-Number(a.dataset.year));cards.forEach(card=>grid.appendChild(card))})});</script>
      <article class="movie-card${hasImage ? "" : " placeholder"}" data-title="${title.toLowerCase()}" data-year="${releaseYear || 0}">
        <a href="/project/${fileName}" class="movie-card-link">
          <div class="poster">
            ${posterContent}
          </div>
          <div class="movie-meta">
            <span class="marker ${number % 3 === 1 ? "square" : number % 3 === 2 ? "triangle" : ""}" aria-hidden="true"></span>
            <h2 style="color:#121212">${title}</h2><span class="year" style="color:#121212">${releaseYear || "—"}</span>
            <span class="number" style="color:#121212">No. ${String(number).padStart(3, "0")}</span><span class="api" style="color:#121212">${api || "Not specified"}</span>
          </div>
        </a>
      </article>
    `;
  }

  // Function to generate project cards
  async function generateProjectCards() {
    try {
      const files = await readdir(filePath);
      const projects = await Promise.all(
        files
          .filter((file) => file.endsWith(".md"))
          .map(async (file) => {
            const fullPath = join(filePath, file);
            const source = await readFile(fullPath, "utf8");
            const { data, content } = matter(source);
            const title = data.title || convertToTitle(file);
            const synopsis = getSynopsis(content);
            return {
              title,
              fileName: file,
              imageUrl: data.imageUrl,
              synopsis,
              releaseYear: data.releaseYear,
              api: data.api,
            };
          })
      );

      const timeline = [...projects].sort((a, b) => Number(a.releaseYear || 9999) - Number(b.releaseYear || 9999) || a.title.localeCompare(b.title));
      const timelineNumbers = new Map(timeline.map((project, index) => [project.fileName, index + 1]));
      const sortedProjects = [...projects].sort((a, b) => a.title.localeCompare(b.title));
      const sortedCards = sortedProjects
        .map((project) => buildCard({ ...project, number: timelineNumbers.get(project.fileName) }));
      const apiGroups = new Map();
      for (const project of sortedProjects) {
        const api = (project.api || "").trim() || "Not specified";
        if (!apiGroups.has(api)) apiGroups.set(api, []);
        apiGroups.get(api).push(project);
      }
      const apiDirectory = [...apiGroups.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([api, groupedProjects]) => `<section class="api-group"><h2>${escapeHtml(api)}</h2><ul>${groupedProjects.map((project) => `<li><a href="/project/${encodeURIComponent(project.fileName)}">${escapeHtml(project.title)}</a></li>`).join("")}</ul></section>`)
        .join("");

      return `<section class="movie-gallery" aria-label="Movie project list">${sortedCards.join("")}</section><section class="api-directory" id="apis" aria-label="Projects grouped by web API"><h1>WEB APIS</h1><div class="api-groups">${apiDirectory}</div></section><script>(function(){const sort=document.querySelector('.sort'),grid=document.querySelector('.movie-gallery');if(!sort||!grid)return;let mode='year';sort.setAttribute('role','button');sort.setAttribute('tabindex','0');sort.setAttribute('aria-label','Toggle sort order');const update=()=>{const cards=[...grid.querySelectorAll('.movie-card')];cards.sort((a,b)=>mode==='alpha'?a.dataset.title.localeCompare(b.dataset.title,undefined,{numeric:true}):Number(b.dataset.year)-Number(a.dataset.year));cards.forEach(card=>grid.appendChild(card));sort.firstChild.textContent=mode==='alpha'?'SORT: A–Z ':'SORT: RELEASE YEAR ';};sort.addEventListener('click',()=>{mode=mode==='year'?'alpha':'year';update()});sort.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();sort.click()}});update()})();</script>`;
    } catch (error) {
      console.error("Error reading project files:", error);
      return "<p>Error loading projects</p>";
    }
  }

  const links = await generateProjectCards();

  return {
    statusCode: 200,
    headers: {
      "cache-control":
        "no-cache, no-store, must-revalidate, max-age=0, s-maxage=0",
      "content-type": "text/html; charset=utf8",
    },
    body: layout({
      links,
      heroImageUrl: process.env.ARC_STORAGE_PUBLIC_PRAISE_CAGE_COM_ASSETS
        ? `https://${process.env.ARC_STORAGE_PUBLIC_PRAISE_CAGE_COM_ASSETS}.s3.${process.env.AWS_REGION || "us-east-1"}.amazonaws.com/cage-hero-portrait.png`
        : "/_static/assets/cage-hero-portrait.png",
    }),
  };
}
