-- Moon Mission Game Leaderboard Schema
-- Run this in your Supabase SQL Editor

-- Create the leaderboard table
CREATE TABLE IF NOT EXISTS moon_mission_scores (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    player_name VARCHAR(50) NOT NULL,
    score INTEGER NOT NULL,
    distance INTEGER NOT NULL,
    obstacles_avoided INTEGER NOT NULL,
    mission_completed BOOLEAN DEFAULT false,
    time_taken INTEGER, -- in seconds
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster leaderboard queries
CREATE INDEX idx_scores_leaderboard ON moon_mission_scores(score DESC, created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE moon_mission_scores ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to read scores
CREATE POLICY "Anyone can view scores" ON moon_mission_scores
    FOR SELECT USING (true);

-- Create policy to allow anyone to insert scores
CREATE POLICY "Anyone can insert scores" ON moon_mission_scores
    FOR INSERT WITH CHECK (true);

-- Optional: Add a function to get top 10 scores
CREATE OR REPLACE FUNCTION get_top_scores(limit_count INTEGER DEFAULT 10)
RETURNS TABLE (
    player_name VARCHAR(50),
    score INTEGER,
    distance INTEGER,
    obstacles_avoided INTEGER,
    mission_completed BOOLEAN,
    time_taken INTEGER,
    created_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        moon_mission_scores.player_name,
        moon_mission_scores.score,
        moon_mission_scores.distance,
        moon_mission_scores.obstacles_avoided,
        moon_mission_scores.mission_completed,
        moon_mission_scores.time_taken,
        moon_mission_scores.created_at
    FROM moon_mission_scores
    ORDER BY moon_mission_scores.score DESC, moon_mission_scores.created_at ASC
    LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;
