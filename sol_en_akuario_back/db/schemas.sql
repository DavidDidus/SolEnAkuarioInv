create table ingredients (
    id ingredient_id primary key,
    name varchar(255) not null,
    unit varchar(50) not null,
    stock decimal not null,
    min decimal,
    cost decimal not null,
    category varchar(100)
);

create table recipes (
    id recipe_id primary key,
    name varchar(255) not null,
    id product_id references products(id),
    yield_units decimal not null,
    steps text
);

create table products (
    id product_id primary key,
    name varchar(255) not null,
    price decimal not null
);

create table recipe_ingredients (
    recipe_id uuid references recipes(id) on delete cascade,
    ingredient_id uuid references ingredients(id),
    qty decimal not null,
    id recipe_ingredient_id primary key
);

create table sales (
    id sale_id primary key,
    date timestamp not null,
    total_amount decimal not null
);

create table sale_items (
    sale_id uuid references sales(id) on delete cascade,
    product_id uuid references products(id),
    quantity integer not null,
    price decimal not null
);