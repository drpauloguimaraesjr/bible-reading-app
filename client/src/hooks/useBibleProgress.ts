import { useEffect, useState } from "react";

export interface BibleMonth {
  month: number;
  monthName: string;
  books: string[];
  completed?: boolean;
}

export interface BiblePlan {
  plan: BibleMonth[];
}

export function useBibleProgress() {
  const [plan, setPlan] = useState<BibleMonth[]>([]);
  const [completedMonths, setCompletedMonths] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const response = await fetch("/bible-reading-plan.json");
        const data: BiblePlan = await response.json();
        setPlan(data.plan);

        // Load completed months from localStorage
        const saved = localStorage.getItem("bibleCompletedMonths");
        if (saved) {
          setCompletedMonths(new Set(JSON.parse(saved)));
        }
      } catch (error) {
        console.error("Error loading Bible plan:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, []);

  const toggleMonthCompletion = (month: number) => {
    const newCompleted = new Set(completedMonths);
    if (newCompleted.has(month)) {
      newCompleted.delete(month);
    } else {
      newCompleted.add(month);
    }
    setCompletedMonths(newCompleted);
    localStorage.setItem("bibleCompletedMonths", JSON.stringify(Array.from(newCompleted)));
  };

  const resetProgress = () => {
    setCompletedMonths(new Set());
    localStorage.removeItem("bibleCompletedMonths");
  };

  const progressPercentage = plan.length > 0 ? (completedMonths.size / plan.length) * 100 : 0;

  return {
    plan,
    completedMonths,
    toggleMonthCompletion,
    resetProgress,
    progressPercentage,
    loading,
  };
}
