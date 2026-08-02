
export const userTable = `
CREATE TABLE IF NOT EXISTS users(
id SERIAL PRIMARY KEY,
first_name VARCHAR(100),
last_name varchar(100),
email VARCHAR(100) UNIQUE,
password varchar(100),
gender VARCHAR(10) CHECK (gender IN ('male', 'female')),
age_group VARCHAR(10) CHECK (age_group IN ('18-29', '30-39', '40-49', '50+')),
current_weight FLOAT,
target_weight FLOAT,
height FLOAT,
bmi FLOAT,
goal TEXT,
activity_level VARCHAR(20) CHECK (activity_level IN ('not_active', 'lightly_active', 'very_active')),
allergy TEXT[],
cheat_day VARCHAR(10) CHECK (cheat_day IN ('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday')),
ramadan_mode BOOLEAN DEFAULT false,
daily_water_target FLOAT,
onboarding_answers JSONB,
role VARCHAR(10) CHECK (role IN ('user', 'admin')) DEFAULT 'user',
created_at TIMESTAMP DEFAULT NOW()
)
`

export const foodTable =`
CREATE TABLE IF NOT EXISTS foods(
id SERIAL PRIMARY KEY,
name TEXT,
category VARCHAR(20) CHECK (category IN ('breakfast', 'lunch', 'dinner', 'snack', 'suhoor', 'iftar')),
calories INT,
recipe TEXT,
alternative_ingredient TEXT,
allergens TEXT[],
cuisines VARCHAR(100),
age_group TEXT[],
gender_suitability VARCHAR(10) CHECK (gender_suitability IN ('male', 'female', 'both')),
created_at TIMESTAMP DEFAULT NOW()
)
`

export const mealPlansTable = `
CREATE TABLE IF NOT EXISTS meal_plans(
id SERIAL PRIMARY KEY,
user_id INT REFERENCES users(id),
week_start_date DATE,
plan JSONB,
grocery_list JSONB,
generated_by_ai BOOLEAN DEFAULT true,
created_at TIMESTAMP DEFAULT NOW()
)
`

export const weightTrackerTable = `
CREATE TABLE IF NOT EXISTS weight_tracker(
id SERIAL PRIMARY KEY,
user_id INT REFERENCES users(id),
weight FLOAT,
bmi FLOAT,
logged_at TIMESTAMP DEFAULT NOW(),
ai_feedback TEXT
)
`

export const waterTrackerTable = `
CREATE TABLE IF NOT EXISTS water_tracker(
id SERIAL PRIMARY KEY,
user_id INT REFERENCES users(id),
amount INT,
logged_at TIMESTAMP DEFAULT NOW()
)
`

export const progressTable = `
CREATE TABLE IF NOT EXISTS progress(
id SERIAL PRIMARY KEY,
user_id INT REFERENCES users(id),
content TEXT,
image_url TEXT,
created_at TIMESTAMP DEFAULT NOW()
)
`

export const likeTable = `
CREATE TABLE IF NOT EXISTS likes(
id SERIAL PRIMARY KEY,
user_id INT REFERENCES users(id),
progress_id INT REFERENCES progress(id),
created_at TIMESTAMP DEFAULT NOW()
)
` 

export const commentTable = `
CREATE TABLE IF NOT EXISTS comments(
id SERIAL PRIMARY KEY,
user_id INT REFERENCES users(id),
progress_id INT REFERENCES progress(id),
content TEXT,
created_at TIMESTAMP DEFAULT NOW()
)
`

