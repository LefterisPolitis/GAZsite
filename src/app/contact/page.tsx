import SiteHeader from "@/components/SiteHeader";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-6">
      <SiteHeader active="home" />
      <div className="mt-10">
        <h1 className="text-3xl font-bold mb-6">Contact</h1>
        <p className="opacity-90 mb-4">
          Για οποιαδήποτε ερώτηση, πρόταση ή συνεργασία, μπορείτε να επικοινωνήσετε μαζί μας στο:
        </p>
        <a href="mailto:info@gaz-project.com" className="text-lime-400 hover:text-lime-300 text-xl font-mono">
          info@gaz-project.com
        </a>
      </div>
    </main>
  );
}