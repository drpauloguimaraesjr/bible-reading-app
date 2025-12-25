import { MonthCard } from "@/components/MonthCard";
import { useBibleProgress } from "@/hooks/useBibleProgress";
import { Button } from "@/components/ui/button";
import { RotateCcw, BookOpen } from "lucide-react";
import { useState } from "react";

/**
 * Design: Minimalismo Espiritual Contemporâneo
 * - Espaço em branco generoso
 * - Paleta neutra com acento âmbar dourado
 * - Layout assimétrico com sidebar
 * - Tipografia hierárquica: Playfair Display para títulos, Inter para corpo
 */

export default function Home() {
  const { plan, completedMonths, toggleMonthCompletion, resetProgress, progressPercentage, loading } =
    useBibleProgress();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <BookOpen className="w-12 h-12 text-amber-600 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-600">Carregando plano de leitura...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "Playfair Display" }}>
                  Plano de Leitura Bíblica
                </h1>
                <p className="text-sm text-gray-600">Método do Avó - Um Ano Completo</p>
              </div>
            </div>

            {completedMonths.size > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowResetConfirm(true)}
                className="gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Resetar
              </Button>
            )}
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Progresso do Ano</span>
              <span className="text-sm font-semibold text-amber-600">
                {completedMonths.size} de {plan.length} meses
              </span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-amber-600 transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plan.map((month) => (
            <MonthCard
              key={month.month}
              month={month}
              isCompleted={completedMonths.has(month.month)}
              onToggle={() => toggleMonthCompletion(month.month)}
            />
          ))}
        </div>

        {/* Empty State */}
        {plan.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">Nenhum plano de leitura disponível</p>
          </div>
        )}
      </main>

      {/* Reset Confirmation Dialog */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg max-w-sm w-full p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Resetar Progresso?</h2>
            <p className="text-gray-600 mb-6">
              Isso limpará todo o seu progresso de leitura. Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-3 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowResetConfirm(false)}
              >
                Cancelar
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  resetProgress();
                  setShowResetConfirm(false);
                }}
              >
                Resetar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-gray-600">
            Criado com ❤️ baseado no método de leitura bíblica criado pelo avó
          </p>
        </div>
      </footer>
    </div>
  );
}
