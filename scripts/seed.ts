import "dotenv/config";
import { dbConnect } from "../src/lib/db";
import Post from "../src/models/Post";
import NowPlaying from "../src/models/NowPlaying";
import Poll from "../src/models/Poll";
import Goty from "../src/models/Goty";

async function run() {
  await dbConnect();

  await Promise.all([
    Post.deleteMany({}),
    NowPlaying.deleteMany({}),
    Poll.deleteMany({}),
    Goty.deleteMany({}),
  ]);

  const backlogPosts = [
    {
      title: "Metal Gear Solid 3 — Snake Eater (Retro lookback)",
      subtitle: "Διαχρονικό stealth, σχολείο στο pacing",
      slug: "mgs3-retro-lookback",
      excerpt: "Γιατί παραμένει διαχρονικό; μηχανισμοί, pacing και σκηνοθεσία.",
      coverUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200",
      category: "Backlog",
      rating: 9.2,
      award: "gold",
      verdictNote: "Ο ορισμός του stealth adventure. Πατάει γερά ακόμα.",
      content: `# Αναδρομή
Το **MGS3** παραμένει σημείο αναφοράς...`,
      tags: ["retro", "stealth", "ps2"],
      publishedAt: new Date(2024, 0, 12),
    },
    {
      title: "Half-Life 2 — 20 χρόνια μετά",
      subtitle: "Physics, level design και narrative",
      slug: "half-life-2-20-years",
      excerpt: "Το level design που άντεξε στον χρόνο.",
      coverUrl: "https://images.unsplash.com/photo-1526401485004-2fda9f4c9a3f?q=80&w=1200",
      category: "Backlog",
      rating: 9.5,
      award: "gold",
      verdictNote: "Αριστούργημα ροής & σχεδιασμού σκηνών.",
      content: `Το **HL2** δείχνει πως...`,
      tags: ["retro", "pc"],
      publishedAt: new Date(2024, 2, 20),
    },
    {
      title: "Dark Souls — Γιατί το level design είναι σχολείο",
      subtitle: "Undead Burg, shortcuts και world cohesion",
      slug: "dark-souls-level-design",
      excerpt: "Σχεδιασμός κόσμου και πρόκληση.",
      coverUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200",
      category: "Backlog",
      rating: 9.0,
      award: "silver",
      verdictNote: "Δύσκολο αλλά δίκαιο. Απίθανα δεμένο world.",
      content: `Αν κάτι ξεχωρίζει...`,
      tags: ["soulslike"],
      publishedAt: new Date(2024, 4, 5),
    },
    {
      title: "Resident Evil 4 (2005) — Η γέννηση του modern TPS",
      subtitle: "Κάμερα ώμου, ένταση και set-pieces",
      slug: "re4-2005-modern-tps",
      excerpt: "Επηρέασε μια ολόκληρη γενιά shooters.",
      coverUrl: "https://images.unsplash.com/photo-1605901309584-818e25960a8b?q=80&w=1200",
      category: "Backlog",
      rating: 9.1,
      award: "gold",
      verdictNote: "Φρέσκο ακόμη και σήμερα.",
      content: `Το **RE4** καθιέρωσε...`,
      tags: ["tps", "capcom"],
      publishedAt: new Date(2024, 6, 14),
    },
    {
      title: "Chrono Trigger — Time travel done right",
      subtitle: "Σενάριο, endings και combat",
      slug: "chrono-trigger-time-travel",
      excerpt: "Κορυφαίο tempo και πολλαπλά endings.",
      coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200",
      category: "Backlog",
      rating: 9.3,
      award: "gold",
      verdictNote: "Κλασικό JRPG, διαχρονικό.",
      content: `Το **Chrono Trigger**...`,
      tags: ["jrpg", "snes"],
      publishedAt: new Date(2024, 8, 9),
    },
    {
      title: "God of War II — Spectacle πριν τα set-pieces",
      subtitle: "Cinematic action χωρίς κενά",
      slug: "gow2-spectacle",
      excerpt: "Έστησε τη σκηνή για όλο το genre.",
      coverUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200",
      category: "Backlog",
      rating: 8.9,
      award: "bronze",
      verdictNote: "Δυνατό δεύτερο μέρος με ρυθμό.",
      content: `Το **GoW2** συνεχίζει...`,
      tags: ["action"],
      publishedAt: new Date(2024, 9, 2),
    },
  ];

  const posts2025 = [
    {
      title: "2025 — Release #1",
      subtitle: "Δυνατή αρχή χρονιάς",
      slug: "2025-release-1",
      excerpt: "Πρώτη δυνατή κυκλοφορία της χρονιάς.",
      coverUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200",
      category: "2025",
      rating: 8.2,
      award: "silver",
      verdictNote: "Καλό πακέτο, αδύναμο mid-game.",
      content: `# Review
Καλή αίσθηση χειρισμού...`,
      tags: ["pc", "2025"],
      publishedAt: new Date(2025, 0, 18),
    },
    {
      title: "2025 — Release #2",
      subtitle: "Open-world με ελευθερία",
      slug: "2025-release-2",
      excerpt: "Μεγάλο open-world με νέες ιδέες.",
      coverUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200",
      category: "2025",
      rating: 8.3,
      award: "silver",
      verdictNote: "Δυνατό art direction, θέλει δουλειά στα quests.",
      content: `Το **combat** είναι στιβαρό...`,
      tags: ["openworld", "2025"],
      publishedAt: new Date(2025, 2, 10),
    },
    {
      title: "2025 — Release #3",
      subtitle: "Indie με φοβερό art",
      slug: "2025-release-3",
      excerpt: "Indie διαμαντάκι με ωραίες ιδέες.",
      coverUrl: "https://images.unsplash.com/photo-1526401485004-2fda9f4c9a3f?q=80&w=1200",
      category: "2025",
      rating: 8.7,
      award: "gold",
      verdictNote: "Μικρό, κομψό, θυμάσαι γιατί παίζεις.",
      content: `Ατμόσφαιρα, μουσική...`,
      tags: ["indie", "2025"],
      publishedAt: new Date(2025, 3, 28),
    },
    {
      title: "2025 — Release #4",
      subtitle: "AA με έξυπνη οικονομία",
      slug: "2025-release-4",
      excerpt: "AA παραγωγή που στέκεται.",
      coverUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200",
      category: "2025",
      rating: 7.8,
      award: "dnf",
      verdictNote: "Συμπαγές gameplay, κάποιες ανισορροπίες.",
      content: `Ικανοποιητικά συστήματα...`,
      tags: ["aa", "2025"],
      publishedAt: new Date(2025, 4, 12),
    },
    {
      title: "2025 — Release #5",
      subtitle: "Narrative & choices",
      slug: "2025-release-5",
      excerpt: "Έμφαση στην ιστορία και τα choices.",
      coverUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200",
      category: "2025",
      rating: 8.4,
      award: "silver",
      verdictNote: "Δέσιμο χαρακτήρων, απαλό gameplay.",
      content: `Κρατάει τον παίκτη...`,
      tags: ["narrative", "2025"],
      publishedAt: new Date(2025, 5, 3),
    },
    {
      title: "2025 — Release #6",
      subtitle: "Shooter με δυνατά systems",
      slug: "2025-release-6",
      excerpt: "AI & encounters που ξεχωρίζουν.",
      coverUrl: "https://images.unsplash.com/photo-1505740106531-4243f3831c78?q=80&w=1200",
      category: "2025",
      rating: 8.0,
      award: "bronze",
      verdictNote: "Ωραίο gunfeel, περιμένω DLCs.",
      content: `Τα encounters...`,
      tags: ["shooter", "2025"],
      publishedAt: new Date(2025, 6, 21),
    },
  ];

  const essays = [
    {
      title: "Γιατί τα remakes αξίζουν όταν σέβονται το όραμα",
      subtitle: "Fidelity vs Re-imagining",
      slug: "essay-remakes-vision",
      excerpt: "Όταν το νέο σέβεται το παλιό.",
      coverUrl: "https://images.unsplash.com/photo-1520975693416-35a6b8c7a77f?q=80&w=1200",
      category: "gnwmi",
      content: `Τα **remakes** έχουν αξία όταν υπηρετούν το αρχικό όραμα...`,
      publishedAt: new Date(2025, 1, 9),
    },
    {
      title: "Παιχνίδια-υπηρεσίες: πότε καίνε τους παίκτες;",
      subtitle: "Seasons, FOMO και healthy loops",
      slug: "essay-live-service-burnout",
      excerpt: "Η λεπτή γραμμή ανάμεσα σε engagement και κούραση.",
      coverUrl: "https://images.unsplash.com/photo-1614680376742-1ddb2d7b1e12?q=80&w=1200",
      category: "gnwmi",
      content: `Seasons, battle passes, καθημερινά objectives...`,
      publishedAt: new Date(2025, 2, 3),
    },
    {
      title: "Το art direction νικά τα τεχνικά teraflops",
      subtitle: "Γιατί θυμόμαστε εικόνες, όχι pixels",
      slug: "essay-art-direction-over-teraflops",
      excerpt: "Σκέψεις για αισθητική και μνήμη.",
      coverUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200",
      category: "gnwmi",
      content: `Το **art** ξεπερνά...`,
      publishedAt: new Date(2025, 3, 15),
    },
  ];

  await Post.insertMany([...backlogPosts, ...posts2025, ...essays]);

  await NowPlaying.insertMany([
    {
      title: "Elden Ring",
      platform: "PC",
      coverUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800",
      progress: 42,
      miniReview: "Εξαιρετικό combat μέχρι στιγμής!",
    },
    {
      title: "Metroid Dread",
      platform: "Switch",
      coverUrl: "https://images.unsplash.com/photo-1520975693416-35a6b8c7a77f?q=80&w=800",
      progress: 65,
      miniReview: "Σφιχτός σχεδιασμός και ωραία boss fights.",
    },
    {
      title: "Hades II (EA)",
      platform: "PC",
      coverUrl: "https://images.unsplash.com/photo-1605901309584-818e25960a8b?q=80&w=800",
      progress: 25,
      miniReview: "Combat polish αλλά θέλει ακόμα ισορροπίες.",
    },
  ]);

  await Poll.create({
    question: "Ποια πλατφόρμα προτιμάς για single-player;",
    options: [
      { text: "PC", votes: 3 },
      { text: "PlayStation", votes: 2 },
      { text: "Xbox", votes: 1 },
      { text: "Switch", votes: 4 },
    ],
    isActive: true,
    context: "global",
  });

  await Poll.create({
    question: "Ποιο παιχνίδι να βγάλω πρώτο από το Backlog;",
    options: [
      { text: "Chrono Trigger", votes: 2 },
      { text: "MGS3", votes: 1 },
      { text: "Dark Souls", votes: 0 },
    ],
    isActive: true,
    context: "backlog",
  });

  await Goty.insertMany([
    {
      year: 2025,
      title: "Game #1",
      coverUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800",
      rank: 1,
    },
    {
      year: 2025,
      title: "Game #2",
      coverUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800",
      rank: 2,
    },
    {
      year: 2025,
      title: "Game #3",
      coverUrl: "https://images.unsplash.com/photo-1526401485004-2fda9f4c9a3f?q=80&w=800",
      rank: 3,
    },
  ]);

  console.log("✅ Seed complete.");
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
