import SiteHeader from "@/components/SiteHeader";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-6">
      <SiteHeader active="home" />
      <div className="mt-10 max-w-2xl">
        <h1 className="text-4xl font-bold mb-6">About GAZ</h1>
        <p className="text-lg leading-relaxed opacity-90 mb-4">
          Το <strong>GAZ (Project Z)</strong> είναι ένα προσωπικό project αφιερωμένο στην αγάπη για το gaming design, την αισθητική και τις εμπειρίες που μένουν.
        </p>
        <p className="text-lg leading-relaxed opacity-90 mb-4">
          Δεν είμαστε ειδησεογραφικό site. Εδώ θα βρείτε αναλύσεις για παιχνίδια του παρελθόντος (Backlog), κριτικές για νέες κυκλοφορίες και προσωπικά δοκίμια (Essays) γύρω από τη βιομηχανία.
        </p>
        <p className="text-lg leading-relaxed opacity-90">
          Στόχος είναι η ειλικρίνεια και η εμβάθυνση στο "γιατί" ένα παιχνίδι είναι καλό, πέρα από τα γραφικά και το hype.
        </p>
      </div>
    </main>
  );
}