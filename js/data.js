/* ===== ManhwaPics data =====
   R2 = your Cloudflare R2 public bucket URL (no slash at the end).
   Each manhwa lives in its own folder in the bucket: <slug>/<files>
   To add a manhwa: copy one block, change the values, upload its images to R2. */
const R2 = "https://pub-234e5f5ca649417aa04fd1177d6df785.r2.dev";

const MANHWA = [
  {
    slug: "star-embracing-swordmaster",
    title: "Star-Embracing Swordmaster",
    status: "Ongoing",
    rating: "",                       // leave "" to hide the badge
    genres: ["Action", "Fantasy"],    // edit to match
    description: "Write the manhwa summary here.",
    readUrl: "",                      // official site to read it on
    cover: "star-embracing-swordmaster/star-embracing-swordmaster-cover.webp",
    images: [
      // add paths as you upload them, e.g.
      // "star-embracing-swordmaster/001.webp",
    ]
  }
];

/* Downloads an image. Needs CORS enabled on the R2 bucket,
   otherwise it falls back to opening the image in a new tab. */
async function downloadImage(url, name, say) {
  try {
    const r = await fetch(url, { mode: "cors" });
    if (!r.ok) throw new Error("bad response");
    const blob = await r.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name || "image.webp";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    if (say) say("Downloaded");
  } catch (e) {
    window.open(url, "_blank");
    if (say) say("Opened image - save it from there");
  }
}
