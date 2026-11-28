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
      { file: "images/image-047.png", name: "Sword and Snowy Town", caption: "A blond knight in a blue cape leans on his sword hilt with a misty, snow-dusted town behind him.", tags: ["knight", "sword", "snow", "town"] },
            { file: "images/image-051.png", name: "Sword Raised in the Light", caption: "A white-haired swordsman in a dark cloak holds a sword upright before his face, bathed in light from above in a deep blue glow.", tags: ["swordsman", "sword", "cloak", "dramatic"] },
      { file: "images/image-052.png", name: "Glowing Blade", caption: "A shadowed figure grips a glowing blue sword upright in front of him against a night sky, blue light curling around the blade.", tags: ["sword", "glowing blade", "silhouette", "epic"] },
      { file: "images/image-053.png", name: "In the Embrace of God", caption: "A smiling priest asks if it was cold last night, and the blond young man claims he couldn't feel cold in the embrace of God, while a flashback shows him training with a sword in the dark.", tags: ["dialogue", "priest", "humor", "flashback"] },
      { file: "images/image-054.png", name: "An Honest Believer", caption: "A blond young man prays with bowed head in front of a glowing golden cross, a bowl and bread on the table before him.", tags: ["prayer", "cross", "golden light", "portrait"] },
      { file: "images/image-055.png", name: "The Glowing-Eyed Horde", caption: "A crowd of snarling, shadowy humans with glowing blue eyes reaches toward the viewer in the dark.", tags: ["horror", "glowing eyes", "crowd", "dark"] },
      { file: "images/image-056.png", name: "A Bible That Trembles", caption: "An old priest holds up a bible written with holy ink and says its writing trembles like a leaf in a storm, while a dark-haired man watches, wary.", tags: ["dialogue", "priest", "bible", "tense"] },
      { file: "images/image-057.png", name: "Shadow Over the Swordsman", caption: "A huge silhouette of a shirtless man looms over a small blond swordsman, with a glowing crossguard between them against a blue starry sky.", tags: ["silhouette", "sword", "dramatic", "scale"] },
      { file: "images/image-058.png", name: "Kneeling at Dawn", caption: "A silhouetted figure kneels with his forehead against his planted sword, a snowy camp below and sun-lit mountains behind.", tags: ["silhouette", "sunrise", "mountains", "snow", "camp"] },
      { file: "images/image-059.png", name: "Green Flame Swordsman", caption: "A bearded swordsman in green armor stands on a rock under a night sky, his sword and one eye wrapped in glowing green energy.", tags: ["swordsman", "green", "glowing blade", "full body", "action"] },
      { file: "images/image-060.png", name: "Kneeling in the Window Light", caption: "A blond young man in a white cape kneels on one knee with his eyes closed, a sword at his hip and bright golden light from the window behind him.", tags: ["kneeling", "portrait", "golden light", "full body"] },
      { file: "images/image-061.png", name: "A Calm Smile", caption: "A dark-haired man in a vest over a high collar tilts his head with a calm smile against a golden, striped background.", tags: ["portrait", "smile", "golden light", "calm"] },
      { file: "images/image-062.png", name: "Wolf Behind Him", caption: "A dark-haired man in a vest with a glowing eye stands before the huge flaming-eyed face of a wolf, with fiery orange light all around.", tags: ["beast", "glowing eyes", "fire", "dramatic"] },
      { file: "images/image-063.png", name: "Beneath the Banner", caption: "A bearded man in a gray coat with a red jewel brooch stands with glowing white eyes in front of a golden sword-and-castle crest.", tags: ["portrait", "glowing eyes", "crest", "dramatic"] },
      { file: "images/image-064.png", name: "Moonlit Cloak", caption: "A white-haired swordsman in a billowing dark cloak looks down with his eyes closed, one eye glowing blue, a large moon behind him.", tags: ["portrait", "moon", "cloak", "glowing eyes"] },
      { file: "images/image-065.png", name: "Green Glow", caption: "Close-up of a bearded man with a glowing green eye, green energy flowing around his head and shoulders.", tags: ["close-up", "glowing eyes", "green", "beard"] },
      { file: "images/image-066.png", name: "Reaching for the Golden City", caption: "Seen from behind, a dark-haired boy in a dim street reaches up toward a glowing golden city above the rooftops.", tags: ["reaching", "city", "golden light", "silhouette", "town"] },
      { file: "images/image-067.png", name: "Sly Smile", caption: "A dark-haired man in a fur-collared coat leans in with a sly half-smile, his hand resting on a sword hilt.", tags: ["portrait", "smile", "fur cloak", "sword"] },
      { file: "images/image-068.png", name: "Eyes in the Dark", caption: "A pale-haired figure with glowing white eyes and a smear of blood on his chin stares out from the shadows in front of a barred window.", tags: ["portrait", "glowing eyes", "blood", "dark"] },
      { file: "images/image-069.png", name: "Crate and Coins", caption: "Two near-identical blond men face each other against a split blue background, one holding a wooden crate and the other a basket of gold coins.", tags: ["duo", "mirror", "coins", "full body"] },
      { file: "images/image-070.png", name: "Seven Stares", caption: "Two rows of stern men in dark clothing, brows lowered, glare in the same direction in a tense, ominous moment.", tags: ["multi-panel", "tense", "faces", "group"] },
      { file: "images/image-071.png", name: "Knight with the Banner", caption: "A smirking brown-haired knight in white armor and a red cape rides a horse beside a tall banner showing a golden sword-and-castle crest.", tags: ["knight", "horse", "banner", "armor", "smirk"] },
      { file: "images/image-072.png", name: "Hooded Blue Surge", caption: "A hooded figure thrusts out one open palm, surrounded by swirling streams of bright blue energy.", tags: ["magic", "hooded", "blue", "action"] },
      { file: "images/image-073.png", name: "Beneath the Giant", caption: "A kneeling young man in a white shirt looks up at a huge, shadowy figure with a glowing eye towering against a giant moon.", tags: ["scale", "moon", "silhouette", "dramatic"] },
      { file: "images/image-074.png", name: "A Priest's Blessing", caption: "A priest in white reaches out to bless a kneeling young swordsman in golden light at an altar, then a close-up shows the priest's face, sweating.", tags: ["priest", "kneeling", "golden light", "multi-panel"] },
      { file: "images/image-075.png", name: "Sword and Flame", caption: "A knight in white armor and a red cape holds a sword upright before his face, his hand covering one eye, swirls of fire all around him.", tags: ["knight", "sword", "fire", "dramatic"] },
      { file: "images/image-076.png", name: "Blessing of Fire", caption: "A knight in white armor holds a long sword in front of his face with his eyes closed, his raised hand at his forehead, in a wall of orange flames.", tags: ["knight", "sword", "fire", "prayer"] },
      { file: "images/image-077.png", name: "I Becomes We", caption: "A rider on a black horse and a swordsman plunge through a blue slash of light and ice, with narration about the horizon where \"I\" becomes \"we\".", tags: ["action", "horse", "blue", "narration"] },
      { file: "images/image-078.png", name: "Chapter 33 Title Card", caption: "The Star-Embracing Swordmaster title card for chapter 33, in glowing blue lettering against a starry night sky.", tags: ["title card", "stars", "logo", "chapter 33"] },
      { file: "images/image-079.png", name: "Token and Handkerchief", caption: "A smiling priest holds an identity token above a blue-haired noblewoman who holds a purple handkerchief, with narration about the handkerchief bearing the noble lady's name.", tags: ["dialogue", "priest", "noblewoman", "narration"] },
      { file: "images/image-080.png", name: "Blue Eyes in Pink Light", caption: "Close-up of a white-haired young man with glowing blue eyes and a faint scar, his hair lit pink and white by the light behind him.", tags: ["close-up", "glowing eyes", "scar", "portrait"] },
            { file: "images/image-081.png", name: "The Old Man's Grin", caption: "A white-haired old man with a long pointed beard grins wickedly, one eye glowing blue, as he lifts a hand against a dark, starry background.", tags: ["close-up", "elderly", "glowing eyes", "sinister", "smile"] },
      { file: "images/image-082.png", name: "Chapter 40 Title Card", caption: "The Star-Embracing Swordmaster title card for chapter 40, in glowing icy-blue lettering on a white background.", tags: ["title card", "logo", "chapter 40", "blue"] },
      { file: "images/image-083.png", name: "Shadow with White Eyes", caption: "A massive silhouette with a smooth dark head and two narrow glowing white eyes looms against a blue, starry cloud.", tags: ["silhouette", "glowing eyes", "dark", "ominous"] },
      { file: "images/image-084.png", name: "Too Dark to Recognize", caption: "Inside a dim prison cell, a voice teases that someone squatting in the shadows is hard to recognize, while a figure stands outside the bars.", tags: ["dialogue", "prison", "humor", "dark"] },
      { file: "images/image-085.png", name: "Are You an Idiot?", caption: "A red-haired nun scolds a kneeling blond young man, asking what he's doing and whether he's an idiot, in front of tall, bright cathedral windows.", tags: ["dialogue", "nun", "kneeling", "church", "humor"] },
      { file: "images/image-086.png", name: "Window Light Conversation", caption: "A tall blond swordsman in a dark cloak faces a red-haired nun in front of golden cathedral windows, as she asks \"What?\".", tags: ["dialogue", "nun", "church", "golden light", "full body"] },
      { file: "images/image-087.png", name: "The Embrace", caption: "A blond swordsman in a long cloak holds a crying red-haired nun in his arms, wrapped in golden light against a white background.", tags: ["embrace", "emotional", "nun", "golden light", "full body"] },
      { file: "images/image-088.png", name: "Why Are You Acting Like That?", caption: "A brown-haired young man in a cloak rests his chin on a gauntleted fist, sweating, and asks why someone is acting that way.", tags: ["dialogue", "portrait", "awkward", "humor"] },
      { file: "images/image-089.png", name: "Hugging the Pillow", caption: "A red-haired girl sits on a white cushioned seat hugging a large pillow in her arms, a window and tree behind her.", tags: ["portrait", "red hair", "pillow", "gentle"] },
      { file: "images/image-090.png", name: "Sparkling Profile", caption: "A blond young man in profile with his chin resting on a gloved hand, his blue eye and the light around him glittering.", tags: ["portrait", "profile", "sparkles", "blond"] },
      { file: "images/image-091.png", name: "Wolf Above, Eyes Aglow", caption: "A white-haired young man with glowing blue eyes stares ahead as a wolf's face with the same blue eyes rises above his head.", tags: ["portrait", "beast", "glowing eyes", "wolf", "blue"] },
      { file: "images/image-092.png", name: "Chapter 57 Title Card", caption: "The Star-Embracing Swordmaster title card for chapter 57, in glowing golden lettering with a warm orange light rising from below.", tags: ["title card", "logo", "chapter 57", "golden light"] },
      { file: "images/image-093.png", name: "One Eye Behind the Blade", caption: "A blazing sword blade covers half of a young man's face, only one pale blue eye visible, against dark orange fire and glowing sparks.", tags: ["close-up", "sword", "fire", "eye", "dramatic"] },
      { file: "images/image-094.png", name: "Swordsman Against the Stars", caption: "A shadowed swordsman with glowing eyes and spiky hair raises his blade, a bright blue-white starry sky behind him.", tags: ["swordsman", "silhouette", "glowing eyes", "stars", "action"] },
      { file: "images/image-095.png", name: "The Old Man's Hand", caption: "A wild-haired old man bares his teeth in a wicked grin, one eye glowing blue, his hand held up in front of him.", tags: ["close-up", "elderly", "glowing eyes", "sinister", "grin"] },
            { file: "images/image-096.png", name: "Red-Haired Stare", caption: "A wavy red-haired young person with sharp red eyes looks sideways with a stern expression, one hand raised, in a green tunic against a teal background.", tags: ["portrait", "red hair", "intense", "close-up"] },
      { file: "images/image-097.png", name: "Moonlit Blade", caption: "A white-haired swordsman in a blue cloak holds a long sword upright in front of his face, a giant pale moon and glittering light behind him.", tags: ["swordsman", "sword", "moon", "blue", "dramatic"] },
      { file: "images/image-098.png", name: "Crimson Warrior", caption: "A scarred man with long slicked-back hair and a glowing amber eye gazes upward in red-tinted light, a blade across his chest.", tags: ["portrait", "scar", "red", "intense", "warrior"] },
      { file: "images/image-099.png", name: "Lightning Charge", caption: "A cloaked rider on a dark horse thrusts a blazing white sword forward, lightning crackling around them and a green spark at his eye.", tags: ["action", "horse", "lightning", "sword", "dramatic"] },
      { file: "images/image-100.png", name: "Tattooed Scythe", caption: "A muscular fighter with heavy tribal tattoos and a fur-trimmed sleeve raises a curved, scythe-like blade, his shadowed face lit only by one glowing white eye.", tags: ["warrior", "tattoos", "weapon", "glowing eyes", "fur"] },
      { file: "images/image-101.png", name: "Blade Raised, Eyes Aglow", caption: "A white-haired young man with glowing blue eyes and a green spark at one eye grips a sword hilt and raises the blade beside his face.", tags: ["swordsman", "sword", "glowing eyes", "portrait", "action"] },
      { file: "images/image-102.png", name: "The Fallen Dragon Is Crying", caption: "A white-bearded man with spiky hair and red eyes, in a fur mantle, stands in falling snow before distant spires and says the fallen dragon is crying.", tags: ["dialogue", "elderly", "snow", "fur cloak", "portrait"] },
      { file: "images/image-103.png", name: "No More Tricks", caption: "A dark-haired man in a fur cloak and a white-haired man in a red cape stand side by side in icy light, warning that any more tricks won't be let off lightly.", tags: ["dialogue", "duo", "fur cloak", "tense", "icy"] },
            { file: "images/image-048.png", name: "A Little Prank", caption: "A smiling dark-haired woman with her cheek resting on her hand, surrounded by flower petals and pink roses, says it was her and she played a little prank.", tags: ["portrait", "smile", "roses", "dialogue", "humor"] },
      { file: "images/image-049.png", name: "Whores' Knight, Jorge", caption: "A muscular bearded man with a tied-back topknot grips a sword hilt in front of his chin, his eyes glowing white, labeled \"Whores' Knight [Jorge]\".", tags: ["portrait", "knight", "sword", "beard", "glowing eyes"] },
      { file: "images/image-050.png", name: "Money Bug", caption: "A grinning bearded man with a hook for a hand offers to give as many of those as you want if you work for him, saying his name is Money Bug.", tags: ["dialogue", "villain", "hook", "beard", "smile"] },
      { file: "images/image-104.png", name: "Fur-Collared Sneer", caption: "A dark blue-haired man in a white fur mantle and gold-trimmed collar tilts his head back with gritted teeth and a disdainful sidelong look.", tags: ["portrait", "fur cloak", "sneer", "tense", "noble"] },
      { file: "images/image-105.png", name: "Cold Sidelong Glance", caption: "A blond man with swept-back hair and sharp blue eyes looks off to the side, his face half in shadow, wearing a red coat with gold trim.", tags: ["portrait", "blond", "blue eyes", "cold", "red coat"] },
      { file: "images/image-106.png", name: "Knight Beneath Blue Sky", caption: "A dark-haired man in white and gold armor with a red cape smiles faintly against a bright blue sky with scattered clouds.", tags: ["knight", "armor", "smile", "sky", "portrait"] },
      { file: "images/image-107.png", name: "Smug Knight", caption: "A brown-haired man in white-and-gold armor smirks with half-lidded eyes, his fringe shadowing one eye against a cloudy sky.", tags: ["knight", "armor", "smirk", "sky", "portrait"] },
      { file: "images/image-108.png", name: "Eyes Shifting", caption: "A two-panel close-up of a blond character's pale blue eyes as they glance from one side to the other beneath heavy lashes.", tags: ["close-up", "eyes", "blue eyes", "blond", "two-panel"] },
      { file: "images/image-109.png", name: "Quiet Blue Gaze", caption: "A blond young man in a dark cloak looks over his shoulder with a calm, expressionless face, one blue eye glinting in soft backlight.", tags: ["portrait", "blond", "blue eyes", "calm", "cloak"] },
      { file: "images/image-110.png", name: "Answer Me", caption: "A blond hooded figure in profile clenches his teeth in a bright backlit glow and demands, \"Oi, answer me, will you?\"", tags: ["dialogue", "blond", "cloak", "profile", "tense"] },
      { file: "images/image-111.png", name: "Flustered Pillow Hug", caption: "A red-haired young man in a white shirt and brown skirt-like bottoms blushes and sweats as he hugs a bundle of cloth to his face, seated by a curtained window.", tags: ["red hair", "blush", "embarrassed", "humor", "indoor"] },
      { file: "images/image-112.jpg", name: "...Hmm?", caption: "A white-haired old man with a long white beard and a dark cloak tilts his head in confusion against a black background, a question mark floating beside him.", tags: ["elderly", "beard", "confused", "dialogue", "cloak"] },
      { file: "images/image-113.png", name: "Thoughtful Profile", caption: "A blond man with slicked-back hair rests his chin on his fist in profile, one blue eye narrowed as he thinks in warm light.", tags: ["portrait", "blond", "profile", "thoughtful", "blue eyes"] },
      { file: "images/image-114.png", name: "Swirling the Wine", caption: "A shirtless blond man with long swept-back hair closes his eyes and swirls a glass of red wine in warm, dim light.", tags: ["wine", "blond", "calm", "indulgent", "portrait"] },
      { file: "images/image-115.png", name: "Nervous Smile in Fur", caption: "A blond man with bright blue eyes, wearing a fur mantle over silver armor, smiles thinly as a bead of sweat runs down his cheek.", tags: ["portrait", "blond", "fur cloak", "armor", "nervous"] },
      { file: "images/image-116.png", name: "Soft Smile, Icy Light", caption: "A dark-haired man in a black turtleneck and white fur collar gives a gentle, knowing smile in cold, hazy light.", tags: ["portrait", "smile", "fur", "icy", "dark hair"] },
      { file: "images/image-117.png", name: "Grinning Redbeard", caption: "A red-haired, red-bearded man in a red coat with gold trim leans his chin on his fist and grins widely with a scarred, weathered face.", tags: ["portrait", "beard", "grin", "red hair", "villain"] },
      { file: "images/image-118.png", name: "Bearded Profile", caption: "A dark-haired, bearded man in a dark suit with a red gem at his tie is seen in sharp profile against a white background, his hair swept back by the wind.", tags: ["profile", "beard", "suit", "dramatic", "dark hair"] },
      { file: "images/image-119.png", name: "Lounging in Pink Drapes", caption: "A dark-haired man in a brown vest and black armband sits relaxed with his hands clasped and a faint smirk, framed by pink curtains and a tall window.", tags: ["indoor", "smirk", "seated", "curtains", "portrait"] },
      { file: "images/image-120.png", name: "Glowing-Eyed Standoff", caption: "A blond man seen from behind faces four tense men with shadowed faces and glowing blue eyes, with blue flames rising in the dark behind them.", tags: ["group", "glowing eyes", "blue flames", "tense", "dramatic"] },
          { file: "images/image-121.png", name: "Answer Me, Full Panel", caption: "A blond hooded figure in profile clenches his teeth in a bright backlit glow, demanding, \"Oi, answer me, will you?\" in a tall panel.", tags: ["dialogue", "blond", "cloak", "profile", "tense"] },
      { file: "images/image-122.png", name: "Sparkling Blue Stare", caption: "A close-up of a blond young man with wide blue eyes and slightly parted lips, golden sparkles around him and a dark cloak at his collar.", tags: ["close-up", "blond", "blue eyes", "sparkles", "surprised"] },
      { file: "images/image-123.png", name: "Oho? I See.", caption: "A white-haired old man in a brown cloak strokes his long white beard with a gloved hand and says, \"Oho? ...I see.\"", tags: ["dialogue", "elderly", "beard", "cloak", "amused"] },
      { file: "images/image-124.png", name: "Violet Eye, Scarred Cheek", caption: "A silver-haired man with a violet eye and a scar across his cheek looks sharply to the side in profile, wearing a red collar before drifting smoke.", tags: ["profile", "silver hair", "scar", "purple eyes", "tense"] },
      { file: "images/image-125.png", name: "Silent Dots", caption: "A blond young man in a plain beige tunic looks down and to the side with a flat expression, a speech bubble holding only silent dots.", tags: ["dialogue", "blond", "silent", "blue eyes", "portrait"] },
      { file: "images/image-126.png", name: "Red-Eyed Glare in Fur", caption: "A dark-haired man in a white fur mantle and gold-trimmed collar glares straight ahead, his face in shadow and his eyes glowing red.", tags: ["portrait", "red eyes", "fur cloak", "menacing", "noble"] },
      { file: "images/image-127.png", name: "Cape and Surprise", caption: "A blond man in a red cape with a gold shoulder clasp smiles faintly with glowing blue eyes as an exclamation mark bubble pops up below him.", tags: ["portrait", "blond", "red cape", "glowing eyes", "dialogue"] },
      { file: "images/image-128.png", name: "It Had to Be Done", caption: "A blond man in white armor and a red cape with gold patterns stands in profile in cold light, smiling slightly as he says it was something that had to be done.", tags: ["dialogue", "blond", "red cape", "armor", "profile"] },
      { file: "images/image-129.png", name: "Smiling Profile in Cold Light", caption: "A pale-haired man in profile wears a faint smile, one blue eye visible, with a red collar and cold light falling across his face.", tags: ["profile", "blond", "smile", "blue eyes", "icy"] },
      { file: "images/image-130.png", name: "Prayer in the Light", caption: "A blond man in a dark cloak kneels with clasped hands against his forehead, a sword at his hip, beneath a glowing rose window and tall arched windows.", tags: ["kneeling", "prayer", "cathedral", "cloak", "dramatic"] },
      { file: "images/image-131.png", name: "Diagonal Red Glare", caption: "A diagonally split panel with a dark-haired man in white fur glaring with glowing red eyes, while the chin and red collar of another man show in the upper panel.", tags: ["red eyes", "fur cloak", "tense", "split panel", "menacing"] },
      { file: "images/image-132.png", name: "Puzzled Lounge", caption: "A blond man in a brown cloak and fur-trimmed boots sits slouched with his cheek on his fist beside a curtained window, a question mark bubble above him.", tags: ["seated", "blond", "confused", "dialogue", "indoor"] },
      { file: "images/image-133.png", name: "Blazing Blade Rider", caption: "A cloaked rider on a dark horse thrusts a glowing white sword forward amid crackling lightning, a green spark at his eye.", tags: ["action", "horse", "lightning", "sword", "dramatic"] },
      { file: "images/image-134.png", name: "Smirk Across the Divide", caption: "A diagonally split panel with a blond man with glowing blue eyes smirking in the upper half and a dark-haired figure in fur partly visible below.", tags: ["split panel", "smirk", "glowing eyes", "blond", "tense"] },

]}]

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