import { BibleMonth } from "@/hooks/useBibleProgress";
import { CheckCircle2, Circle } from "lucide-react";

interface MonthCardProps {
  month: BibleMonth;
  isCompleted: boolean;
  onToggle: () => void;
}

export function MonthCard({ month, isCompleted, onToggle }: MonthCardProps) {
  return (
    <div
      className={`
        relative p-6 rounded-lg border transition-all duration-300 cursor-pointer
        ${
          isCompleted
            ? "bg-amber-50 border-amber-200 shadow-md"
            : "bg-white border-gray-200 hover:border-amber-300 hover:shadow-sm"
        }
      `}
      onClick={onToggle}
    >
      {/* Linha vertical decorativa */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 to-amber-200 rounded-l-lg" />

      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            {isCompleted ? (
              <CheckCircle2 className="w-6 h-6 text-amber-600 flex-shrink-0" />
            ) : (
              <Circle className="w-6 h-6 text-gray-300 flex-shrink-0" />
            )}
            <h3 className="text-xl font-semibold text-gray-900">{month.monthName}</h3>
          </div>

          <div className="space-y-2">
            {month.books.map((book, index) => (
              <p
                key={index}
                className={`text-sm transition-colors ${
                  isCompleted ? "text-amber-700" : "text-gray-600"
                }`}
              >
                {book}
              </p>
            ))}
          </div>
        </div>

        {/* Indicador visual de conclusão */}
        <div className="flex-shrink-0 text-right">
          <div
            className={`
              w-12 h-12 rounded-full flex items-center justify-center
              ${isCompleted ? "bg-amber-200" : "bg-gray-100"}
            `}
          >
            <span className="text-sm font-semibold text-gray-700">{month.month}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
