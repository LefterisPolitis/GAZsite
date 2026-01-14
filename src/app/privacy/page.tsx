import SiteHeader from "@/components/SiteHeader";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-6">
      <SiteHeader active="home" />
      <article className="prose prose-invert prose-zinc max-w-none mt-10">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="opacity-70 mb-4">Last updated: {new Date().toLocaleDateString()}</p>
        
        <p>At GAZ (Project Z), accessible from https://gaz-project.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by GAZ and how we use it.</p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Log Files</h2>
        <p>GAZ follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.</p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Cookies and Web Beacons</h2>
        <p>Like any other website, GAZ uses "cookies". These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited.</p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Google DoubleClick DART Cookie</h2>
        <p>Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to www.website.com and other sites on the internet.</p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Consent</h2>
        <p>By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.</p>
      </article>
    </main>
  );
}