'use client';

import { ScoreBreakdown as ScoreBreakdownType } from '@/types/restaurant';

interface ScoreBreakdownProps {
  scores: ScoreBreakdownType;
  compact?: boolean;
}

const SCORE_LABELS = {
  food: { label: 'Food', color: 'food', emoji: '🍽️' },
  ambiance: { label: 'Ambiance', color: 'ambiance', emoji: '✨' },
  service: { label: 'Service', color: 'service', emoji: '👋' },
  value: { label: 'Value', color: 'value', emoji: '💰' },
};

export default function ScoreBreakdown({ scores, compact = false }: ScoreBreakdownProps) {
  const avgScore = (scores.food + scores.ambiance + scores.service + scores.value) / 4;

  if (compact) {
    return (
      <div className="flex items-center gap-3">
        {(Object.keys(SCORE_LABELS) as Array<keyof typeof SCORE_LABELS>).map((key) => (
          <div key={key} className="flex items-center gap-1" title={SCORE_LABELS[key].label}>
            <span className="text-xs">{SCORE_LABELS[key].emoji}</span>
            <span className={`text-sm font-medium score-${key}`}>
              {scores[key]}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold">Rating Breakdown</h4>
        <div className="flex items-center gap-1.5">
          <span className="text-lg font-bold">{avgScore.toFixed(1)}</span>
          <span className="text-sm text-neutral-500">/ 10</span>
        </div>
      </div>

      {(Object.keys(SCORE_LABELS) as Array<keyof typeof SCORE_LABELS>).map((key) => {
        const { label, color, emoji } = SCORE_LABELS[key];
        const score = scores[key];
        const percentage = (score / 10) * 100;

        return (
          <div key={key}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span>{emoji}</span>
                <span className="text-sm font-medium">{label}</span>
              </div>
              <span className="text-sm font-semibold">{score}</span>
            </div>
            <div className="score-bar">
              <div
                className={`score-fill ${color}`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}

      <p className="text-xs text-neutral-500 mt-4 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
        Scores calculated from aggregated reviews and expert ratings
      </p>
    </div>
  );
}

// Inline score display for cards
export function InlineScores({ scores }: { scores: ScoreBreakdownType }) {
  return (
    <div className="flex gap-2 text-xs">
      <span className="text-green-600 dark:text-green-400" title="Food">
        F:{scores.food}
      </span>
      <span className="text-purple-600 dark:text-purple-400" title="Ambiance">
        A:{scores.ambiance}
      </span>
      <span className="text-blue-600 dark:text-blue-400" title="Service">
        S:{scores.service}
      </span>
      <span className="text-amber-600 dark:text-amber-400" title="Value">
        V:{scores.value}
      </span>
    </div>
  );
}
