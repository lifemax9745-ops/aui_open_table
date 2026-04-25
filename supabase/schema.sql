-- Supabase Schema for AUI Open Table

CREATE TABLE users (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  year_level INTEGER CHECK (year_level >= 1 AND year_level <= 4),
  school TEXT CHECK (school IN ('SSE', 'SBA', 'SLS', 'SHC')),
  major TEXT,
  residence TEXT CHECK (residence IN ('on_campus', 'off_campus', 'downtown', 'annex')),
  language_comfort TEXT CHECK (language_comfort IN ('ar', 'fr', 'en', 'mixed')),
  social_style INTEGER CHECK (social_style >= 1 AND social_style <= 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE daily_optins (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  table_type TEXT CHECK (table_type IN ('connect', 'purpose', 'giveback', 'dilemma')),
  preferred_dining_hall TEXT,
  time_window TEXT CHECK (time_window IN ('early', 'mid', 'late')),
  matched BOOLEAN DEFAULT FALSE,
  group_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, date)
);

CREATE TABLE groups (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  table_type TEXT,
  dining_hall TEXT,
  table_number TEXT,
  prompt_text TEXT,
  members UUID[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE reflections (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) NOT NULL,
  group_id UUID REFERENCES groups(id) NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  would_sit_again BOOLEAN,
  new_connection_names TEXT,
  open_reflection TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, group_id)
);

CREATE TABLE belonging_surveys (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) NOT NULL,
  week TEXT NOT NULL,
  score_q1 INTEGER,
  score_q2 INTEGER,
  score_q3 INTEGER,
  score_q4 INTEGER,
  score_q5 INTEGER,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, week)
);

-- RLS Policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_optins ENABLE ROW LEVEL SECURITY;
ALTER TABLE groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE reflections ENABLE ROW LEVEL SECURITY;
ALTER TABLE belonging_surveys ENABLE ROW LEVEL SECURITY;

-- Allow users to read and update their own profile
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON users FOR INSERT WITH CHECK (auth.uid() = id);

-- Allow users to manage their own opt-ins
CREATE POLICY "Users can view own optins" ON daily_optins FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own optins" ON daily_optins FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own optins" ON daily_optins FOR UPDATE USING (auth.uid() = user_id);

-- Allow users to view groups they are in
CREATE POLICY "Users can view their groups" ON groups FOR SELECT USING (auth.uid() = ANY(members));

-- Allow users to manage their own reflections
CREATE POLICY "Users can view own reflections" ON reflections FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own reflections" ON reflections FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Allow users to manage their own belonging surveys
CREATE POLICY "Users can view own surveys" ON belonging_surveys FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own surveys" ON belonging_surveys FOR INSERT WITH CHECK (auth.uid() = user_id);
