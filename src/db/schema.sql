-- Create books table
CREATE TABLE IF NOT EXISTS books (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    category VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    author VARCHAR(255) NOT NULL,
    published_date TIMESTAMP NOT NULL,
    publisher VARCHAR(255),
    pages INTEGER,
    isbn VARCHAR(20) UNIQUE
);
