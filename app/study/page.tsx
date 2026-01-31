import { questions } from "../data/questions";
import { concepts } from "../data/concepts";

export default function StudyPage() {
  const categories = [...new Set(questions.map((q) => q.category))];

  return (
    <div className="min-h-screen">
      <main className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold text-white mb-2">Study Guide</h1>
        <p className="text-slate-400 mb-8">
          Review all {questions.length} questions and answers organized by category.
          Key concepts are highlighted to help you understand the material.
        </p>

        {categories.map((category) => {
          const categoryQuestions = questions.filter(
            (q) => q.category === category
          );
          const categoryConcepts = concepts.filter(
            (c) => c.category === category
          );

          return (
            <section key={category} className="mb-12">
              <h2 className="text-2xl font-semibold text-blue-400 mb-6 pb-2 border-b border-slate-700">
                {category}
              </h2>

              {/* Concept Explanations */}
              {categoryConcepts.length > 0 && (
                <div className="space-y-4 mb-8">
                  {categoryConcepts.map((concept, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-r from-indigo-900/40 to-slate-800 rounded-lg border border-indigo-700/50 p-5"
                    >
                      <h3 className="text-lg font-semibold text-indigo-300 mb-2">
                        {concept.title}
                      </h3>
                      <p className="text-slate-300 leading-relaxed mb-3">
                        {concept.explanation}
                      </p>
                      {concept.tips && concept.tips.length > 0 && (
                        <div className="bg-slate-900/50 rounded p-3 mt-3">
                          <p className="text-xs uppercase tracking-wide text-indigo-400 mb-2 font-semibold">
                            Key Points to Remember
                          </p>
                          <ul className="space-y-1">
                            {concept.tips.map((tip, tipIdx) => (
                              <li key={tipIdx} className="text-slate-400 text-sm flex items-start">
                                <span className="text-indigo-400 mr-2">•</span>
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Questions */}
              <ul className="space-y-6">
                {categoryQuestions.map((q) => (
                  <li key={q.id} className="bg-slate-800 rounded-lg border border-slate-700 p-5">
                    <p className="font-medium text-white mb-3 text-lg">
                      <span className="text-blue-400">Q{q.id}:</span> {q.question}
                    </p>
                    <p className="text-slate-300 pl-4 border-l-4 border-green-500 bg-slate-900/50 p-3 rounded">
                      <span className="font-medium text-green-400">Answer:</span>{" "}
                      {q.answer}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>
    </div>
  );
}
