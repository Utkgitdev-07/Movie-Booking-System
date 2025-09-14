-- Sample data for testing the Movie Booking System
-- This file contains sample data for cinemas, screens, movies, and shows

-- Insert sample cinemas
INSERT INTO cinemas (name, location, city) VALUES
('PVR Cinemas', 'Phoenix Marketcity, Kurla', 'Mumbai'),
('INOX Megaplex', 'Inorbit Mall, Malad', 'Mumbai'),
('Cinepolis', 'Oberoi Mall, Goregaon', 'Mumbai'),
('PVR Select City', 'Select City Walk, Saket', 'Delhi'),
('INOX Nehru Place', 'Nehru Place Metro Station', 'Delhi'),
('Cinepolis', 'DLF Mall of India, Noida', 'Delhi'),
('PVR Forum Mall', 'Forum Mall, Koramangala', 'Bangalore'),
('INOX Mantri Square', 'Mantri Square Mall', 'Bangalore'),
('Cinepolis', 'Phoenix Marketcity, Whitefield', 'Bangalore');

-- Insert sample screens for each cinema
-- PVR Cinemas (ID: 1)
INSERT INTO screens (cinema_id, name, total_seats, rows, columns) VALUES
(1, 'Screen 1', 100, 10, 10),
(1, 'Screen 2', 120, 12, 10),
(1, 'Screen 3', 80, 8, 10);

-- INOX Megaplex (ID: 2)
INSERT INTO screens (cinema_id, name, total_seats, rows, columns) VALUES
(2, 'Screen A', 150, 15, 10),
(2, 'Screen B', 100, 10, 10),
(2, 'Screen C', 120, 12, 10),
(2, 'Screen D', 90, 9, 10);

-- Cinepolis Mumbai (ID: 3)
INSERT INTO screens (cinema_id, name, total_seats, rows, columns) VALUES
(3, 'Screen 1', 110, 11, 10),
(3, 'Screen 2', 130, 13, 10);

-- PVR Select City (ID: 4)
INSERT INTO screens (cinema_id, name, total_seats, rows, columns) VALUES
(4, 'Screen 1', 140, 14, 10),
(4, 'Screen 2', 100, 10, 10),
(4, 'Screen 3', 160, 16, 10);

-- INOX Nehru Place (ID: 5)
INSERT INTO screens (cinema_id, name, total_seats, rows, columns) VALUES
(5, 'Screen A', 120, 12, 10),
(5, 'Screen B', 100, 10, 10);

-- Cinepolis Noida (ID: 6)
INSERT INTO screens (cinema_id, name, total_seats, rows, columns) VALUES
(6, 'Screen 1', 110, 11, 10),
(6, 'Screen 2', 130, 13, 10),
(6, 'Screen 3', 90, 9, 10);

-- PVR Forum Mall (ID: 7)
INSERT INTO screens (cinema_id, name, total_seats, rows, columns) VALUES
(7, 'Screen 1', 100, 10, 10),
(7, 'Screen 2', 120, 12, 10);

-- INOX Mantri Square (ID: 8)
INSERT INTO screens (cinema_id, name, total_seats, rows, columns) VALUES
(8, 'Screen A', 140, 14, 10),
(8, 'Screen B', 100, 10, 10);

-- Cinepolis Whitefield (ID: 9)
INSERT INTO screens (cinema_id, name, total_seats, rows, columns) VALUES
(9, 'Screen 1', 110, 11, 10),
(9, 'Screen 2', 130, 13, 10);

-- Insert sample movies
INSERT INTO movies (title, description, duration, genre, language, rating, poster_url, release_date) VALUES
('Spider-Man: No Way Home', 'With Spider-Man''s identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear, forcing Peter to discover what it truly means to be Spider-Man.', 148, 'Action, Adventure, Fantasy', 'English', 8.4, 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', '2021-12-17'),
('The Batman', 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city''s hidden corruption and question his family''s involvement.', 176, 'Crime, Drama, Mystery', 'English', 8.1, 'https://image.tmdb.org/t/p/w500/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg', '2022-03-04'),
('Top Gun: Maverick', 'After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when he leads TOP GUN''s elite graduates on a mission that demands the ultimate sacrifice from those chosen to fly it.', 131, 'Action, Drama', 'English', 8.3, 'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg', '2022-05-27'),
('Dune', 'Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people.', 155, 'Adventure, Drama, Sci-Fi', 'English', 8.0, 'https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg', '2021-10-22'),
('No Time to Die', 'James Bond has left active service. His peace is short-lived when Felix Leiter, an old friend from the CIA, turns up asking for help, leading Bond onto the trail of a mysterious villain armed with dangerous new technology.', 163, 'Action, Adventure, Thriller', 'English', 7.3, 'https://image.tmdb.org/t/p/w500/iUgygt3fscRoKWCV1d0C7FbM9TR.jpg', '2021-10-08'),
('Black Widow', 'Natasha Romanoff confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises. Pursued by a force that will stop at nothing to bring her down, Natasha must deal with her history as a spy and the broken relationships left in her wake long before she became an Avenger.', 134, 'Action, Adventure, Sci-Fi', 'English', 6.7, 'https://image.tmdb.org/t/p/w500/qAZ0pzat24kLdO3o8ejmbLxyOac.jpg', '2021-07-09'),
('Shang-Chi and the Legend of the Ten Rings', 'Shang-Chi, the master of weaponry-based Kung Fu, is forced to confront his past after being drawn into the web of the mysterious Ten Rings organization.', 132, 'Action, Adventure, Fantasy', 'English', 7.4, 'https://image.tmdb.org/t/p/w500/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg', '2021-09-03'),
('Eternals', 'The Eternals are a race of immortal beings who lived on Earth and shaped its history and civilizations.', 156, 'Action, Adventure, Drama', 'English', 6.3, 'https://image.tmdb.org/t/p/w500/6AdXwFTRTAzggD2QUTt5B7JFGKL.jpg', '2021-11-05'),
('Doctor Strange in the Multiverse of Madness', 'Doctor Strange teams up with a mysterious teenage girl from his dreams who can travel across multiverses, to battle multiple threats, including other-universe versions of himself, which threaten to wipe out millions across the multiverse.', 126, 'Action, Adventure, Fantasy', 'English', 6.9, 'https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg', '2022-05-06'),
('Thor: Love and Thunder', 'Thor enlists the help of Valkyrie, Korg and ex-girlfriend Jane Foster to fight Gorr the God Butcher, who intends to make the gods extinct.', 118, 'Action, Adventure, Comedy', 'English', 6.2, 'https://image.tmdb.org/t/p/w500/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg', '2022-07-08');

-- Insert sample shows for the next 7 days
-- Get today's date and create shows for the next 7 days
DO $$
DECLARE
    show_date DATE;
    movie_id INT;
    screen_id INT;
    show_time TIME;
    price DECIMAL(8,2);
BEGIN
    -- Loop through next 7 days
    FOR i IN 0..6 LOOP
        show_date := CURRENT_DATE + i;
        
        -- Spider-Man: No Way Home (Movie ID: 1)
        -- PVR Cinemas Screen 1 (Screen ID: 1)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (1, 1, show_date, '10:00:00', 250.00),
        (1, 1, show_date, '13:30:00', 300.00),
        (1, 1, show_date, '17:00:00', 350.00),
        (1, 1, show_date, '20:30:00', 400.00);
        
        -- INOX Megaplex Screen A (Screen ID: 4)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (1, 4, show_date, '11:00:00', 280.00),
        (1, 4, show_date, '14:30:00', 320.00),
        (1, 4, show_date, '18:00:00', 380.00),
        (1, 4, show_date, '21:30:00', 420.00);
        
        -- The Batman (Movie ID: 2)
        -- PVR Cinemas Screen 2 (Screen ID: 2)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (2, 2, show_date, '09:30:00', 280.00),
        (2, 2, show_date, '13:00:00', 320.00),
        (2, 2, show_date, '16:30:00', 380.00),
        (2, 2, show_date, '20:00:00', 420.00);
        
        -- INOX Megaplex Screen B (Screen ID: 5)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (2, 5, show_date, '10:30:00', 300.00),
        (2, 5, show_date, '14:00:00', 350.00),
        (2, 5, show_date, '17:30:00', 400.00),
        (2, 5, show_date, '21:00:00', 450.00);
        
        -- Top Gun: Maverick (Movie ID: 3)
        -- Cinepolis Mumbai Screen 1 (Screen ID: 7)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (3, 7, show_date, '10:15:00', 270.00),
        (3, 7, show_date, '13:45:00', 320.00),
        (3, 7, show_date, '17:15:00', 370.00),
        (3, 7, show_date, '20:45:00', 420.00);
        
        -- Dune (Movie ID: 4)
        -- PVR Select City Screen 1 (Screen ID: 10)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (4, 10, show_date, '11:30:00', 290.00),
        (4, 10, show_date, '15:00:00', 340.00),
        (4, 10, show_date, '18:30:00', 390.00),
        (4, 10, show_date, '22:00:00', 440.00);
        
        -- No Time to Die (Movie ID: 5)
        -- INOX Nehru Place Screen A (Screen ID: 14)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (5, 14, show_date, '10:45:00', 300.00),
        (5, 14, show_date, '14:15:00', 350.00),
        (5, 14, show_date, '17:45:00', 400.00),
        (5, 14, show_date, '21:15:00', 450.00);
        
        -- Black Widow (Movie ID: 6)
        -- Cinepolis Noida Screen 1 (Screen ID: 16)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (6, 16, show_date, '12:00:00', 260.00),
        (6, 16, show_date, '15:30:00', 310.00),
        (6, 16, show_date, '19:00:00', 360.00),
        (6, 16, show_date, '22:30:00', 410.00);
        
        -- Shang-Chi (Movie ID: 7)
        -- PVR Forum Mall Screen 1 (Screen ID: 18)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (7, 18, show_date, '11:15:00', 280.00),
        (7, 18, show_date, '14:45:00', 330.00),
        (7, 18, show_date, '18:15:00', 380.00),
        (7, 18, show_date, '21:45:00', 430.00);
        
        -- Eternals (Movie ID: 8)
        -- INOX Mantri Square Screen A (Screen ID: 20)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (8, 20, show_date, '09:45:00', 270.00),
        (8, 20, show_date, '13:15:00', 320.00),
        (8, 20, show_date, '16:45:00', 370.00),
        (8, 20, show_date, '20:15:00', 420.00);
        
        -- Doctor Strange 2 (Movie ID: 9)
        -- Cinepolis Whitefield Screen 1 (Screen ID: 22)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (9, 22, show_date, '12:30:00', 290.00),
        (9, 22, show_date, '16:00:00', 340.00),
        (9, 22, show_date, '19:30:00', 390.00),
        (9, 22, show_date, '23:00:00', 440.00);
        
        -- Thor: Love and Thunder (Movie ID: 10)
        -- PVR Cinemas Screen 3 (Screen ID: 3)
        INSERT INTO shows (movie_id, screen_id, show_date, show_time, price) VALUES
        (10, 3, show_date, '10:30:00', 250.00),
        (10, 3, show_date, '13:00:00', 300.00),
        (10, 3, show_date, '15:30:00', 350.00),
        (10, 3, show_date, '18:00:00', 400.00);
        
    END LOOP;
END $$;

-- Insert a test admin user (for admin panel access)
INSERT INTO users (name, email, password, phone) VALUES
('Admin User', 'admin@moviebooking.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9876543210');

-- Insert a few test regular users
INSERT INTO users (name, email, password, phone) VALUES
('John Doe', 'john.doe@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9876543211'),
('Jane Smith', 'jane.smith@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9876543212'),
('Bob Johnson', 'bob.johnson@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9876543213');

-- Insert some sample bookings
-- Get some show IDs and user IDs for sample bookings
INSERT INTO bookings (user_id, show_id, seats, total_amount, booking_status) VALUES
(2, 1, '[{"row": 1, "col": 5}, {"row": 1, "col": 6}]', 500.00, 'confirmed'),
(2, 5, '[{"row": 3, "col": 2}, {"row": 3, "col": 3}]', 600.00, 'confirmed'),
(3, 10, '[{"row": 2, "col": 8}]', 300.00, 'confirmed'),
(3, 15, '[{"row": 4, "col": 1}, {"row": 4, "col": 2}, {"row": 4, "col": 3}]', 870.00, 'confirmed'),
(4, 20, '[{"row": 5, "col": 5}, {"row": 5, "col": 6}, {"row": 5, "col": 7}, {"row": 5, "col": 8}]', 1200.00, 'confirmed'),
(2, 25, '[{"row": 6, "col": 3}]', 280.00, 'cancelled');

-- Update the booking dates to be in the past for some bookings
UPDATE bookings SET booking_date = CURRENT_DATE - INTERVAL '2 days' WHERE id IN (1, 2);
UPDATE bookings SET booking_date = CURRENT_DATE - INTERVAL '1 day' WHERE id IN (3, 4);
UPDATE bookings SET booking_date = CURRENT_DATE - INTERVAL '3 days' WHERE id = 5;
UPDATE bookings SET booking_date = CURRENT_DATE - INTERVAL '5 days' WHERE id = 6;