-- Cities
INSERT INTO Cities (name, state) VALUES 
('Mumbai', 'Maharashtra'),
('Delhi', 'Delhi'),
('Bangalore', 'Karnataka'),
('Chennai', 'Tamil Nadu'),
('Hyderabad', 'Telangana');

-- Theaters
INSERT INTO Theaters (cityId, name, address, facilities, latitude, longitude) VALUES 
(1, 'PVR Phoenix Mall', 'Phoenix MarketCity, Kurla West, Mumbai', '["Parking", "Food Court", "Wheelchair Accessible"]', 19.0860, 72.8886),
(1, 'INOX R-City', 'Ghatkopar West, Mumbai', '["Parking", "Food Court"]', 19.0996, 72.9164),
(2, 'PVR Director Cut', 'Vasant Kunj, Delhi', '["Parking", "Gourmet Food", "Recliners"]', 28.5413, 77.1557),
(3, 'Cinepolis Orion', 'Malleshwaram, Bangalore', '["Parking", "IMAX"]', 13.0110, 77.5550),
(4, 'Sathyam Cinemas', 'Royapettah, Chennai', '["Parking", "Food Court", "Dolby Atmos"]', 13.0560, 80.2642),
(5, 'Prasads IMAX', 'Necklace Road, Hyderabad', '["Parking", "IMAX", "Food Court"]', 17.4124, 78.4682);

-- Screens
INSERT INTO Screens (theaterId, name, type, capacity, soundSystem) VALUES 
(1, 'Screen 1', '2D', 200, 'Dolby Atmos'),
(1, 'Screen 2', '3D', 180, 'Dolby Atmos'),
(3, 'Screen 1', '2D', 100, 'Dolby 7.1'),
(4, 'Screen IMAX', 'IMAX', 300, 'IMAX Sound'),
(6, 'Screen 1', 'IMAX', 400, 'IMAX 12-Track');

-- Seat Categories
INSERT INTO SeatCategories (screenId, name, rows, seatsPerRow, price) VALUES 
(1, 'regular', '["A", "B", "C", "D", "E"]', 20, 200),
(1, 'premium', '["F", "G", "H"]', 20, 300),
(1, 'recliner', '["I", "J"]', 15, 500),
(2, 'regular', '["A", "B", "C", "D"]', 20, 250),
(2, 'premium', '["E", "F", "G"]', 20, 350),
(2, 'recliner', '["H"]', 10, 600),
(4, 'premium', '["A", "B", "C", "D", "E", "F", "G", "H"]', 30, 450),
(4, 'recliner', '["I", "J", "K"]', 20, 700);

-- Movies (10 Movies)
INSERT INTO Movies (title, synopsis, duration, rating, genre, language, formats, releaseDate, imdbRating, cast, crew, posterUrl, trailerUrl) VALUES 
('Dune: Part Two', 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge...', 166, 'UA', '["Action", "Adventure", "Sci-Fi"]', '["English", "Hindi"]', '["2D", "IMAX"]', '2024-03-01', 8.8, '[{"name": "Timothée Chalamet", "role": "Paul Atreides"}, {"name": "Zendaya", "role": "Chani"}]', '{"director": "Denis Villeneuve"}', 'dune2_poster.jpg', 'dune2_trailer.mp4'),
('Kung Fu Panda 4', 'Po must train a new warrior when he''s chosen to become the spiritual leader of the Valley of Peace.', 94, 'U', '["Animation", "Action", "Adventure"]', '["English", "Hindi", "Tamil", "Telugu"]', '["2D", "3D"]', '2024-03-08', 6.6, '[{"name": "Jack Black", "role": "Po"}, {"name": "Awkwafina", "role": "Zhen"}]', '{"director": "Mike Mitchell"}', 'kfp4_poster.jpg', 'kfp4_trailer.mp4'),
('Godzilla x Kong: The New Empire', 'Two ancient titans, Godzilla and Kong, clash in an epic battle...', 115, 'UA', '["Action", "Adventure", "Sci-Fi"]', '["English", "Hindi", "Tamil", "Telugu"]', '["2D", "3D", "IMAX", "4DX"]', '2024-03-29', 6.7, '[{"name": "Rebecca Hall", "role": "Ilene Andrews"}, {"name": "Brian Tyree Henry", "role": "Bernie Hayes"}]', '{"director": "Adam Wingard"}', 'gxk_poster.jpg', 'gxk_trailer.mp4'),
('Fighter', 'Top IAF aviators come together in the face of imminent danger...', 166, 'UA', '["Action", "Thriller"]', '["Hindi"]', '["2D", "3D"]', '2024-01-25', 6.5, '[{"name": "Hrithik Roshan", "role": "Patty"}, {"name": "Deepika Padukone", "role": "Minni"}]', '{"director": "Siddharth Anand"}', 'fighter_poster.jpg', 'fighter_trailer.mp4'),
('Oppenheimer', 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.', 180, 'A', '["Biography", "Drama", "History"]', '["English", "Hindi"]', '["2D", "IMAX"]', '2023-07-21', 8.4, '[{"name": "Cillian Murphy", "role": "J. Robert Oppenheimer"}]', '{"director": "Christopher Nolan"}', 'opp_poster.jpg', 'opp_trailer.mp4'),
('Shaitaan', 'A timeless tale of battle between good and evil...', 132, 'UA', '["Horror", "Thriller"]', '["Hindi"]', '["2D"]', '2024-03-08', 7.5, '[{"name": "Ajay Devgn", "role": "Kabir"}, {"name": "R. Madhavan", "role": "Vanraj"}]', '{"director": "Vikas Bahl"}', 'shaitaan_poster.jpg', 'shaitaan_trailer.mp4'),
('Yodha', 'After terrorists hijack a passenger plane, an off-duty soldier aboard devises a strategy to defeat the hijackers...', 130, 'UA', '["Action", "Thriller"]', '["Hindi"]', '["2D"]', '2024-03-15', 6.2, '[{"name": "Sidharth Malhotra", "role": "Arun Katyal"}]', '{"director": "Sagar Ambre"}', 'yodha_poster.jpg', 'yodha_trailer.mp4'),
('Crew', 'Three hard-working women find their destinies lead to some unwarranted situations...', 123, 'UA', '["Comedy", "Drama"]', '["Hindi"]', '["2D"]', '2024-03-29', 7.3, '[{"name": "Tabu", "role": "Geethi"}, {"name": "Kareena Kapoor Khan", "role": "Jasmine"}]', '{"director": "Rajesh Krishnan"}', 'crew_poster.jpg', 'crew_trailer.mp4'),
('Mad Max: Furiosa', 'The origin story of renegade warrior Furiosa before she teamed up with Mad Max.', 148, 'A', '["Action", "Adventure", "Sci-Fi"]', '["English", "Hindi", "Tamil", "Telugu"]', '["2D", "IMAX", "4DX"]', '2024-05-24', 8.0, '[{"name": "Anya Taylor-Joy", "role": "Furiosa"}, {"name": "Chris Hemsworth", "role": "Dementus"}]', '{"director": "George Miller"}', 'furiosa_poster.jpg', 'furiosa_trailer.mp4'),
('Deadpool & Wolverine', 'Wolverine joins the "merc with a mouth" in the third installment of the Deadpool franchise.', 127, 'A', '["Action", "Comedy", "Sci-Fi"]', '["English", "Hindi", "Tamil", "Telugu"]', '["2D", "3D", "IMAX"]', '2024-07-26', 8.5, '[{"name": "Ryan Reynolds", "role": "Wade Wilson"}, {"name": "Hugh Jackman", "role": "Logan"}]', '{"director": "Shawn Levy"}', 'dpw_poster.jpg', 'dpw_trailer.mp4');

-- Shows
INSERT INTO Shows (movieId, screenId, showDate, showTime, format, language, prices) VALUES 
(1, 1, '2024-03-20', '10:30', '2D', 'English', '{"regular": 200, "premium": 300, "recliner": 500}'),
(1, 1, '2024-03-20', '14:30', '2D', 'English', '{"regular": 220, "premium": 320, "recliner": 550}'),
(3, 2, '2024-03-20', '11:00', '3D', 'Hindi', '{"regular": 250, "premium": 350, "recliner": 600}'),
(1, 4, '2024-03-20', '18:00', 'IMAX', 'English', '{"premium": 450, "recliner": 700}'),
(10, 5, '2024-07-26', '20:00', 'IMAX', 'English', '{"regular": 500, "premium": 800, "recliner": 1200}');

-- F&B Items
INSERT INTO FnBItems (category, name, size, price, isVeg) VALUES 
('Popcorn', 'Regular Salted Popcorn', 'Medium', 200, 1),
('Popcorn', 'Cheese Popcorn', 'Large', 350, 1),
('Popcorn', 'Caramel Popcorn', 'Large', 380, 1),
('Beverages', 'Coke', 'Medium', 150, 1),
('Beverages', 'Cold Coffee', 'Regular', 220, 1),
('Snacks', 'Nachos with Cheese', 'Regular', 250, 1),
('Snacks', 'Chicken Hotdog', 'Regular', 180, 0);

-- Users (Sample user)
INSERT INTO Users (name, email, password, mobile, dateOfBirth) VALUES 
('John Doe', 'john@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+919876543210', '1990-01-01');
