import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      <main className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold text-center text-white mb-4">
          California Real Estate Exam Prep
        </h1>
        <p className="text-center text-slate-400 mb-12">
          Prepare for your California real estate salesperson exam with practice questions covering all exam categories.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <Link
            href="/study"
            className="block bg-slate-800 rounded-lg border border-slate-700 p-8 hover:border-blue-500 transition-colors"
          >
            <h2 className="text-2xl font-semibold text-blue-400 mb-4">
              Study Guide
            </h2>
            <p className="text-slate-300 mb-4">
              Review all questions and answers organized by category. Perfect for learning the material before testing yourself.
            </p>
            <ul className="text-sm text-slate-400 space-y-1">
              <li>- Questions with detailed answers</li>
              <li>- Organized by exam category</li>
              <li>- Easy to scan and review</li>
            </ul>
          </Link>

          <Link
            href="/practice"
            className="block bg-slate-800 rounded-lg border border-slate-700 p-8 hover:border-green-500 transition-colors"
          >
            <h2 className="text-2xl font-semibold text-green-400 mb-4">
              Practice Quiz
            </h2>
            <p className="text-slate-300 mb-4">
              Test your knowledge with multiple choice questions. Submit to see your score and review incorrect answers.
            </p>
            <ul className="text-sm text-slate-400 space-y-1">
              <li>- Multiple choice format</li>
              <li>- Instant scoring</li>
              <li>- Review your mistakes</li>
            </ul>
          </Link>
        </div>

        <div className="mt-12 bg-slate-800 rounded-lg border border-slate-700 p-6">
          <h3 className="text-lg font-semibold text-blue-400 mb-3">
            Exam Categories Covered
          </h3>
          <div className="grid md:grid-cols-2 gap-2 text-slate-300">
            <div>- Property Ownership and Land Use (15%)</div>
            <div>- Laws of Agency and Fiduciary Duties (17%)</div>
            <div>- Property Valuation and Financial Analysis (14%)</div>
            <div>- Financing (9%)</div>
            <div>- Transfer of Property (8%)</div>
            <div>- Practice of Real Estate and Disclosures (25%)</div>
            <div>- Contracts (12%)</div>
          </div>
          <p className="text-sm text-slate-500 mt-4">
            Passing score: 70% (105 out of 150 questions)
          </p>
        </div>
      </main>
    </div>
  );
}
