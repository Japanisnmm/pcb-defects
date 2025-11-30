"use client";
import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";
import { useState } from "react";
import { chatWithAgent } from "../actions";
import ReactMarkdown from "react-markdown";

export default function ChatAgent() {
  const [response, setResponse] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const placeholders = [
    "What are common PCB defects?",
    "How to detect mouse bites on PCB?",
    "What causes short circuits in PCB?",
    "How to prevent missing holes in PCB?",
    "What is IPC standard for PCB inspection?",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResponse("");

    const formData = new FormData(e.currentTarget);
    const text = formData.get("text") as string;

    if (!text || !text.trim()) {
      setError("Please enter a question");
      setLoading(false);
      return;
    }

    try {
      const result = await chatWithAgent(text);

      if (result.success && result.data) {
        setResponse(result.data.reply || JSON.stringify(result.data));
      } else {
        setError(result.error || "Failed to get response");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to get response");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-20">
      <h2 className="mb-10 sm:mb-20 text-xl text-center sm:text-5xl dark:text-white text-black">
        Ask PCB Chat Agent
      </h2>

      <PlaceholdersAndVanishInput
        placeholders={placeholders}
        onChange={handleChange}
        onSubmit={onSubmit}
      />

      {/* Loading State */}
      {loading && (
        <div className="mt-8 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            Processing your question...
          </p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="mt-8 max-w-4xl w-full p-4 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-800 rounded-lg">
          <p className="text-red-700 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Response */}
      {response && !loading && (
        <div className="mt-8 max-w-4xl w-full p-8 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-xl">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-neutral-200 dark:border-neutral-700">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
              Agent Response
            </h3>
          </div>

          <div
            className="prose prose-neutral dark:prose-invert max-w-none
            prose-headings:font-bold prose-headings:text-neutral-900 dark:prose-headings:text-neutral-100
            prose-h1:text-2xl prose-h1:mb-4 prose-h1:pb-2 prose-h1:border-b prose-h1:border-neutral-300 dark:prose-h1:border-neutral-700
            prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-4
            prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-3
            prose-p:text-neutral-700 dark:prose-p:text-neutral-300 prose-p:leading-relaxed prose-p:mb-4
            prose-ul:my-4 prose-ul:ml-6
            prose-li:text-neutral-700 dark:prose-li:text-neutral-300 prose-li:my-2
            prose-strong:text-neutral-900 dark:prose-strong:text-neutral-100 prose-strong:font-semibold
            prose-code:text-blue-600 dark:prose-code:text-blue-400 prose-code:bg-neutral-100 dark:prose-code:bg-neutral-800 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
            prose-hr:my-8 prose-hr:border-neutral-300 dark:prose-hr:border-neutral-700
          "
          >
            <ReactMarkdown>{response}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}
