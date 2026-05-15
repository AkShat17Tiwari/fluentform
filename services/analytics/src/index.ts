import express from 'express';
import type { DashboardStats } from '@fluentform/api-contracts';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'healthy', service: 'analytics' }));

// ── Dashboard stats ───────────────────────────
app.get('/analytics/dashboard', async (req, res) => {
  const stats: DashboardStats = {
    totalSessions: 47,
    totalPracticeSeconds: 8640,
    averageScore: 78.5,
    currentStreak: 12,
    totalXp: 2340,
    wordsMastered: 156,
    weeklyProgress: [
      { day: 'Mon', score: 72, sessions: 3 },
      { day: 'Tue', score: 68, sessions: 2 },
      { day: 'Wed', score: 81, sessions: 4 },
      { day: 'Thu', score: 75, sessions: 3 },
      { day: 'Fri', score: 84, sessions: 5 },
      { day: 'Sat', score: 79, sessions: 2 },
      { day: 'Sun', score: 88, sessions: 4 },
    ],
  };
  res.json({ success: true, data: stats });
});

// ── Leaderboard ───────────────────────────────
app.get('/analytics/leaderboard', async (_req, res) => {
  res.json({ success: true, data: [] });
});

const PORT = process.env.ANALYTICS_PORT ?? 4004;
app.listen(PORT, () => console.log(`[analytics] listening on port ${PORT}`));
