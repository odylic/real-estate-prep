"use client";

import { useState, useEffect } from "react";
import { questions, Question } from "../data/questions";

const QUESTIONS_PER_QUIZ = 10;

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function PracticePage() {
  const [remainingIds, setRemainingIds] = useState<number[]>([]);
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);

  useEffect(() => {
    startNewRound(questions.map((q) => q.id));
  }, []);

  const startNewRound = (availableIds: number[]) => {
    let idsToUse = availableIds;

    if (idsToUse.length === 0) {
      idsToUse = questions.map((q) => q.id);
      setTotalAnswered(0);
      setTotalCorrect(0);
    }

    const shuffledIds = shuffleArray(idsToUse);
    const selectedIds = shuffledIds.slice(0, QUESTIONS_PER_QUIZ);
    const remainingAfterSelection = shuffledIds.slice(QUESTIONS_PER_QUIZ);

    const selectedQuestions = selectedIds.map(
      (id) => questions.find((q) => q.id === id)!
    );

    setRemainingIds(remainingAfterSelection);
    setCurrentQuestions(selectedQuestions);
    setAnswers({});
    setSubmitted(false);
  };

  const handleAnswer = (questionId: number, choiceIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: choiceIndex }));
  };

  const handleSubmit = () => {
    const correct = currentQuestions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    setTotalCorrect((prev) => prev + correct);
    setTotalAnswered((prev) => prev + currentQuestions.length);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNextRound = () => {
    startNewRound(remainingIds);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    startNewRound(questions.map((q) => q.id));
    setTotalAnswered(0);
    setTotalCorrect(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRetryCurrentSet = () => {
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const correctThisRound = currentQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const percentageThisRound = currentQuestions.length > 0
    ? Math.round((correctThisRound / currentQuestions.length) * 100)
    : 0;

  const overallPercentage = totalAnswered > 0
    ? Math.round((totalCorrect / totalAnswered) * 100)
    : 0;

  const questionsRemaining = remainingIds.length;
  const isLastRound = questionsRemaining === 0;

  if (currentQuestions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-400">Loading questions...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <main className="max-w-4xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold text-white mb-2">Practice Quiz</h1>

        <div className="flex flex-wrap gap-4 mb-6 text-sm">
          <div className="bg-blue-900/50 text-blue-300 px-3 py-1 rounded border border-blue-800">
            Round: {currentQuestions.length} questions
          </div>
          <div className="bg-slate-800 text-slate-300 px-3 py-1 rounded border border-slate-700">
            Remaining: {questionsRemaining} of {questions.length} total
          </div>
          {totalAnswered > 0 && (
            <div className="bg-purple-900/50 text-purple-300 px-3 py-1 rounded border border-purple-800">
              Overall: {totalCorrect}/{totalAnswered} ({overallPercentage}%)
            </div>
          )}
        </div>

        {submitted && (
          <div
            className={`mb-8 p-6 rounded-lg border-2 ${
              percentageThisRound >= 70
                ? "bg-green-900/30 border-green-600"
                : "bg-red-900/30 border-red-600"
            }`}
          >
            <h2 className="text-2xl font-bold text-white mb-2">
              {percentageThisRound >= 70 ? "Great job!" : "Keep practicing!"}
            </h2>
            <p className="text-lg text-slate-200">
              This round:{" "}
              <span className="font-bold text-white">
                {correctThisRound} out of {currentQuestions.length}
              </span>{" "}
              ({percentageThisRound}%)
            </p>
            {totalAnswered > 0 && (
              <p className="text-sm text-slate-400 mt-1">
                Overall progress: {totalCorrect}/{totalAnswered} correct ({overallPercentage}%)
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={handleRetryCurrentSet}
                className="bg-yellow-600 text-white px-6 py-2 rounded font-medium hover:bg-yellow-500"
              >
                Retry These 10
              </button>
              {!isLastRound ? (
                <button
                  onClick={handleNextRound}
                  className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-500"
                >
                  Next {Math.min(QUESTIONS_PER_QUIZ, questionsRemaining)} Questions
                </button>
              ) : (
                <button
                  onClick={handleReset}
                  className="bg-green-600 text-white px-6 py-2 rounded font-medium hover:bg-green-500"
                >
                  Start Over (All {questions.length} Questions)
                </button>
              )}
              <button
                onClick={handleReset}
                className="bg-slate-700 text-white px-6 py-2 rounded font-medium hover:bg-slate-600"
              >
                Reset All
              </button>
            </div>
            {isLastRound && (
              <p className="mt-3 text-sm text-slate-400">
                You&apos;ve completed all {questions.length} questions!
              </p>
            )}
          </div>
        )}

        <div className="space-y-8">
          {currentQuestions.map((q, qIndex) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correctIndex;

            return (
              <div
                key={q.id}
                className={`bg-slate-800 rounded-lg border p-6 ${
                  submitted
                    ? isCorrect
                      ? "border-green-500"
                      : userAnswer !== undefined
                      ? "border-red-500"
                      : "border-yellow-500"
                    : "border-slate-700"
                }`}
              >
                <p className="text-xs text-slate-500 mb-2 uppercase tracking-wide">{q.category}</p>
                <p className="font-medium text-white text-lg mb-5">
                  <span className="text-blue-400 font-bold">{qIndex + 1}.</span> {q.question}
                </p>
                <div className="space-y-3">
                  {q.choices.map((choice, index) => {
                    const isSelected = userAnswer === index;
                    const isCorrectAnswer = index === q.correctIndex;

                    let styles = "bg-slate-700/50 border-slate-600 text-slate-200 hover:bg-slate-700 hover:border-slate-500";

                    if (submitted) {
                      if (isCorrectAnswer) {
                        styles = "bg-green-900/50 border-green-500 text-green-100";
                      } else if (isSelected && !isCorrectAnswer) {
                        styles = "bg-red-900/50 border-red-500 text-red-100";
                      } else {
                        styles = "bg-slate-800/50 border-slate-700 text-slate-400";
                      }
                    } else if (isSelected) {
                      styles = "bg-blue-900/50 border-blue-500 text-blue-100";
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => handleAnswer(q.id, index)}
                        disabled={submitted}
                        className={`w-full text-left p-4 rounded-lg border-2 text-base ${styles} ${
                          submitted ? "cursor-default" : "cursor-pointer"
                        }`}
                      >
                        <span className="font-bold mr-3 text-lg">
                          {String.fromCharCode(65 + index)}.
                        </span>
                        {choice}
                        {submitted && isCorrectAnswer && (
                          <span className="ml-2 text-green-400 font-medium">
                            (Correct)
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {submitted && !isCorrect && userAnswer !== undefined && (
                  <p className="mt-4 text-slate-300 bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                    <span className="font-medium text-yellow-400">Explanation:</span> {q.answer}
                  </p>
                )}
                {submitted && userAnswer === undefined && (
                  <p className="mt-4 text-yellow-400 font-medium">
                    You did not answer this question.
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex gap-4 items-center">
          {!submitted ? (
            <button
              onClick={handleSubmit}
              className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-green-500"
            >
              Submit Quiz
            </button>
          ) : (
            !isLastRound && (
              <button
                onClick={handleNextRound}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-500"
              >
                Next {Math.min(QUESTIONS_PER_QUIZ, questionsRemaining)} Questions
              </button>
            )
          )}
          {!submitted && (
            <p className="text-slate-400">
              {Object.keys(answers).length} of {currentQuestions.length} answered
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
