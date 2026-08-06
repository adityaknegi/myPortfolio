-- Arena Survival Game Leaderboard Table
CREATE TABLE IF NOT EXISTS arena_survival_leaderboard (
  id BIGSERIAL PRIMARY KEY,
  player_name TEXT NOT NULL,
  score INTEGER NOT NULL,
  survival_time REAL NOT NULL,
  fruits_collected INTEGER DEFAULT 0,
  hazards_avoided INTEGER DEFAULT 0,
  powerups_collected INTEGER DEFAULT 0,
  max_combo INTEGER DEFAULT 0,
  character_id TEXT NOT NULL,
  difficulty_reached TEXT DEFAULT 'Tutorial',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create index on score for faster leaderboard queries
CREATE INDEX IF NOT EXISTS idx_arena_survival_score ON arena_survival_leaderboard(score DESC);

-- Create index on created_at for filtering recent scores
CREATE INDEX IF NOT EXISTS idx_arena_survival_created_at ON arena_survival_leaderboard(created_at DESC);

-- Enable Row Level Security
ALTER TABLE arena_survival_leaderboard ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to read all scores
CREATE POLICY "Allow public read access" ON arena_survival_leaderboard
  FOR SELECT
  USING (true);

-- Create policy to allow anyone to insert scores
CREATE POLICY "Allow public insert access" ON arena_survival_leaderboard
  FOR INSERT
  WITH CHECK (true);

-- Add comments
COMMENT ON TABLE arena_survival_leaderboard IS 'Stores player scores and stats for Arena Survival game';
COMMENT ON COLUMN arena_survival_leaderboard.player_name IS 'Player display name';
COMMENT ON COLUMN arena_survival_leaderboard.score IS 'Final score achieved';
COMMENT ON COLUMN arena_survival_leaderboard.survival_time IS 'Time survived in seconds';
COMMENT ON COLUMN arena_survival_leaderboard.fruits_collected IS 'Total fruits collected during game';
COMMENT ON COLUMN arena_survival_leaderboard.hazards_avoided IS 'Hazards avoided while shield was active';
COMMENT ON COLUMN arena_survival_leaderboard.powerups_collected IS 'Total powerups collected';
COMMENT ON COLUMN arena_survival_leaderboard.max_combo IS 'Maximum combo achieved';
COMMENT ON COLUMN arena_survival_leaderboard.character_id IS 'Character used for the game';
COMMENT ON COLUMN arena_survival_leaderboard.difficulty_reached IS 'Highest difficulty stage reached';
