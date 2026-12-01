CREATE TABLE IF NOT EXISTS products (id serial primary key, name text not null);
INSERT INTO products (name) VALUES ('espresso'), ('filter'), ('cold brew') ON CONFLICT DO NOTHING;
