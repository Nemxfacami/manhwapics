/* ===== ManhwaPics data =====
   R2   = your Cloudflare R2 public URL (no slash at the end)
   Every manhwa has its own folder in the bucket named after its "slug":
       <slug>/<file>        e.g.  star-embracing-swordmaster/images/image-001.png
   All "file" values below are paths INSIDE that folder.
   Image numbers (#1, #2, ...) come from the order of the images list. */
const R2 = "https://pub-234e5f5ca649417aa04fd1177d6df785.r2.dev";
const assetUrl = (m, file) => `${R2}/${m.slug}/${file}`;

const MANHWA = [
  {
    slug: "star-embracing-swordmaster",
    title: "Star-Embracing Swordmaster",
     altNames: [
      "Star-Fostered Swordmaster", "별을 품은 소드마스터", "Swordmaster Embracing the Stars",
      "The Swordmaster Who Embraces the Stars", "Stellar Swordmaster", "The Star-Embracing Swordmaster",
      "Byeoreul Pumeun Sodeumaseuteo", "Kenshi wa Hoshi o Idaku", "SES",
      "星を抱くソードマスター", "星剣のソードマスター", "星剑大师", "星耀劍士",
      "Звездный Мастер Меча", "Zvezdniy Master Mecha", "سيد السيف الذي يعانق النجوم",
      "Kiếm Sư Ôm Trọn Những Vì Sao", "Maître d'épée embrassant les étoiles",
      "El Espadachín que Abraza las Estrellas", "O Mestre Espadachim que Abraça as Estrelas",
      "Il maestro di spada che abbraccia le stelle", "Pendekar Pedang yang Merangkul Bintang",
      "ยอดนักดาบผู้โอบอุ้มดารา"
    ],                     // other titles, e.g. ["Korean title", "Other name"]
    status: "Ongoing",                // Ongoing / Completed / Hiatus
    type: "Manhwa",
    rating: "",                       // "" hides it (shows a dash)
    genres: ["Action", "Adventure", "Fantasy", "Genius MC"],    // categories - edit to match
    description: "Vlad was a vagrant child of the slums who always admired knights. After an incident where he was struck by black lightning, he began hearing a voice. A knight of blue moonlight appeared one day, and Vlad's back-alley life was turned upside down... Even an obscure star that does not shine in the highest peaks of the night sky is still a star if it wishes to shine.",
    readUrl: "",                      // official site; "" hides the Read button
    cover: "star-embracing-swordmaster-cover.webp",
    images: [
      { file: "images/image-001.png", name: "Image 1",  caption: "", tags: [] },
      { file: "images/image-002.png", name: "Image 2",  caption: "", tags: [] },
      { file: "images/image-003.png", name: "Image 3",  caption: "", tags: [] },
      { file: "images/image-004.png", name: "Image 4",  caption: "", tags: [] },
      { file: "images/image-005.png", name: "Image 5",  caption: "", tags: [] },
      { file: "images/image-006.png", name: "Image 6",  caption: "", tags: [] },
      { file: "images/image-007.png", name: "Image 7",  caption: "", tags: [] },
      { file: "images/image-008.png", name: "Image 8",  caption: "", tags: [] },
      { file: "images/image-009.png", name: "Image 9",  caption: "", tags: [] },
      { file: "images/image-010.png", name: "Image 10", caption: "", tags: [] },
      { file: "images/image-011.png", name: "Image 11", caption: "", tags: [] },
            { file: "images/image-012.png", name: "Like a Civilized Man", caption: "A bearded knight in white armor and a green cape, one eye glowing green, speaks in a swirl of green light.", tags: ["portrait", "glowing eyes", "knight", "green"] },
      { file: "images/image-013.png", name: "Bouquet of Roses", caption: "A smiling blond young man in a brown cloak holds a bouquet of red roses, with sparkles and golden light all around him.", tags: ["portrait", "smile", "roses", "gentle"] },
      { file: "images/image-014.png", name: "The Old Man's Gaze", caption: "A white-haired old man with a long pointed beard looks down with a knowing half-smile.", tags: ["close-up", "elderly", "portrait", "intense"] },
      { file: "images/image-015.png", name: "Calm Before the Castle", caption: "A white-haired man with a goatee stands with his eyes closed in a high red collar, a misty castle behind him.", tags: ["portrait", "castle", "calm", "red cape"] },
      { file: "images/image-016.png", name: "Headache in the North", caption: "One commander tells another to deal with them while a fox-eared girl looks on, and a gauntleted hand presses against a throbbing head.", tags: ["dialogue", "humor", "fox ears", "fur cloak"] },
      { file: "images/image-017.png", name: "Amber Eye", caption: "Extreme close-up of a dark-haired man in a fur-trimmed cloak, one eye glowing amber as embers drift past.", tags: ["close-up", "glowing eyes", "intense", "fur cloak"] },
      { file: "images/image-018.png", name: "Red Cape Standoff", caption: "A smiling blond man in a red cape faces a dark-haired man in a white fur cloak against a blood-red backdrop.", tags: ["standoff", "rivals", "red cape", "dramatic"] },
      { file: "images/image-019.png", name: "Who Raised the Flag?", caption: "A dark-haired man demands to know who allowed the flag to go up, and a smirking blond man says nobody moved, so his subordinates did.", tags: ["dialogue", "confrontation", "rivals", "smirk"] },
      { file: "images/image-020.png", name: "Face to Face", caption: "Nose to nose against an icy blue backdrop, two rivals clash over who gave permission to stand there.", tags: ["confrontation", "rivals", "close-up", "dialogue"] },
      { file: "images/image-021.png", name: "Two in Cold Light", caption: "A fur-cloaked man looms behind a younger dark-haired man in profile, all in icy blue-white tones.", tags: ["portrait", "duo", "icy", "fur cloak"] },
      { file: "images/image-022.png", name: "A Glass of Wine", caption: "A pale-haired man in a red robe swirls a glass of wine with a calm smile, a blood-spotted map on the table in front of him.", tags: ["scheming", "wine", "portrait", "map"] },
      { file: "images/image-023.png", name: "Silhouette Before the Cathedral", caption: "A robed, bearded figure with one glowing blue eye stands before a golden cathedral, a crowd of shadows behind him.", tags: ["silhouette", "cathedral", "glowing eyes", "epic"] },
      { file: "images/image-024.png", name: "Cold Sweat", caption: "A blond, blue-eyed young man in a black cloak glances aside with a bead of sweat on his temple.", tags: ["portrait", "blond", "black cloak", "tense"] },
      { file: "images/image-025.png", name: "Red Cape, White Knights", caption: "A man in a flowing red cape, seen from behind, faces rows of white-cloaked knights under dragon banners.", tags: ["epic", "knights", "banners", "red cape"] },
      { file: "images/image-026.png", name: "Three Gazes", caption: "Three tense close-ups: a stern fur-collared man, a man with a red eye and a long fringe, and a blond man with a sharp blue eye.", tags: ["multi-panel", "close-up", "faces", "tense"] },
      { file: "images/image-027.png", name: "Dragon Slayer", caption: "An armored knight in a red cape stands on a slain white dragon with his sword planted, snow falling and dragon banners behind him.", tags: ["epic", "dragon", "knight", "snow", "blood"] },
      { file: "images/image-028.png", name: "Bloody Hand", caption: "A blond young man screams as he reaches up with a blood-soaked gloved hand, a bloody dagger in the other.", tags: ["action", "blood", "scream", "dagger"] },
      { file: "images/image-029.png", name: "Glowing Blue Eye", caption: "Half of a face in extreme close-up, one eye glowing blue, with a glitchy color-split effect and a pink nebula glow.", tags: ["close-up", "glowing eyes", "glitch", "dramatic"] },
      { file: "images/image-030.png", name: "Ha...", caption: "A white-haired man in a red cape smiles faintly, a thin line of blood running from his glowing blue eye.", tags: ["portrait", "smile", "blood", "glowing eyes"] },
      { file: "images/image-031.png", name: "Charge in the Snow", caption: "A hooded swordsman gallops on a black horse through a glowing blue-white storm, glowing blades hanging overhead.", tags: ["action", "horse", "charge", "snow", "epic"] },
      { file: "images/image-032.png", name: "Glowing Blade Strike", caption: "A spiky-haired young man lunges with a glowing blue-white sword, while above him a silhouette kneels by a planted sword near a snowy camp.", tags: ["action", "sword", "glowing blade", "silhouette"] },
      { file: "images/image-033.png", name: "The Book Offering", caption: "A tall blue-haired woman in a long blue dress and a kneeling blond swordsman pass a small purple book between them against a soft pink glow.", tags: ["gentle", "kneeling", "pink", "book"] },
      { file: "images/image-034.png", name: "Not a Dead Corpse", caption: "A hooded blond boy stands over a fur-wrapped old man lying in a bed, scolded for moving him like a corpse.", tags: ["dialogue", "elderly", "humor", "hooded"] },
      { file: "images/image-035.png", name: "A Man of the North", caption: "A white-bearded old man in furs brags that northerners don't fear the cold, and a blond young man asks if his bones ache with age.", tags: ["dialogue", "elderly", "snow", "humor"] },
            { file: "images/image-036.png", name: "Eye Above", caption: "A shadowed figure with a single glowing eye, a pale blue slit-pupiled eye floating above his head, in a glitchy blue light.", tags: ["silhouette", "glowing eyes", "glitch", "dramatic"] },
      { file: "images/image-037.png", name: "The Knight in Blue", caption: "A blond knight in silver armor and a blue fur-collared cape strides forward, a sword at his hip.", tags: ["knight", "fur cloak", "full body", "icy"] },
      { file: "images/image-038.png", name: "Rows of Knights", caption: "Two long lines of cloaked knights stand with swords planted, flanking a distant figure before a white hall.", tags: ["epic", "knights", "hall", "formation"] },
      { file: "images/image-039.png", name: "The Knight in the Archway", caption: "A white-haired knight in a dark blue fur-collared cape stands under an arch with one hand on his sword.", tags: ["knight", "fur cloak", "portrait", "icy"] },
      { file: "images/image-040.png", name: "A Knight's Honor", caption: "A blond knight bows his head as a sword blade crosses the frame, with narration about a knight keeping his eyes on those above.", tags: ["knight", "sword", "honor", "narration"] },
      { file: "images/image-041.png", name: "The Scrolls", caption: "A white-haired knight in a huge fur mantle kneels and holds up a pair of scrolls, his eyes glowing blue.", tags: ["knight", "scrolls", "kneeling", "glowing eyes"] },
      { file: "images/image-042.png", name: "Bathed in Gold Light", caption: "A blond young man in a golden fur collar and silver armor gazes up as warm light and sparkles surround him.", tags: ["portrait", "golden light", "fur cloak", "blond"] },
      { file: "images/image-043.png", name: "Scarred Swordsman", caption: "A white-haired man with a scar across his eye and a red hood grips his sword in cold blue light.", tags: ["portrait", "scar", "red cape", "sword"] },
      { file: "images/image-044.png", name: "A Drink at the Table", caption: "A dark-haired man in a fur-collared coat sits with his hands clasped and a glass of amber drink in front of him.", tags: ["portrait", "calm", "drink", "fur cloak"] },
      { file: "images/image-045.png", name: "Black-Haired Beasts", caption: "A man jokes that black-haired beasts shouldn't be raised but blond ones must be different, and the blond young man asks what he's talking about.", tags: ["dialogue", "humor", "cloak", "tavern"] },
      { file: "images/image-046.png", name: "Looming Shadow", caption: "A huge shadowed face with two glowing blue eyes looms over a tiny cloaked figure walking through dust below.", tags: ["glowing eyes", "dramatic", "scale", "silhouette"] },
      { file: "images/image-047.png", name: "Sword and Snowy Town", caption: "A blond knight in a blue cape leans on his sword hilt with a misty, snow-dusted town behind him.", tags: ["knight", "sword", "snow", "town"] }
      
    ]
  }
];

/* Downloads an image. Needs CORS on the R2 bucket,
   otherwise it opens the image in a new tab instead.
   The saved file keeps the real extension (.png, .webp, ...). */
async function downloadImage(url, name, say) {
  try {
    const r = await fetch(url, { mode: "cors" });
    if (!r.ok) throw new Error("bad response");
    const blob = await r.blob();
    const ext = url.split("?")[0].split(".").pop();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (name || "image").replace(/\.\w+$/, "") + "." + ext;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    if (say) say("Downloaded");
  } catch (e) {
    window.open(url, "_blank");
    if (say) say("Opened image - save it from there");
  }
}