import { Sparkles, Lightbulb, Code, Zap } from "lucide-react";

const suggestions = [
  {
    icon: Lightbulb,
    title: "Brainstorm ideas",
    description: "Help me think of creative solutions",
  },
  {
    icon: Code,
    title: "Write code",
    description: "Generate and explain code snippets",
  },
  {
    icon: Zap,
    title: "Boost productivity",
    description: "Automate tasks and workflows",
  },
];

interface EmptyStateProps {
  onSuggestionClick: (text: string) => void;
}

export function EmptyState({ onSuggestionClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <div className="max-w-3xl w-full space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-zinc-100">How can I help you today?</h1>
          <p className="text-zinc-400">
            Start a conversation or try one of these suggestions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {suggestions.map((suggestion, index) => {
            const Icon = suggestion.icon;
            return (
              <button
                key={index}
                onClick={() => onSuggestionClick(suggestion.description)}
                className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800/50 transition-colors text-left group"
              >
                <Icon className="w-5 h-5 text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="text-zinc-100 mb-1">{suggestion.title}</h3>
                <p className="text-sm text-zinc-500">{suggestion.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
