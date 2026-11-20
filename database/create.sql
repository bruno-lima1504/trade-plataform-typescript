drop schema if exists app;

create schema app;

create table app.account (
    account_id uuid primary key,
    name text,
    email text,
    document text,
    password text
);

create table app.balance (
    account_id uuid,
    asset_id text,
    quantity numeric,
    PRIMARY KEY (account_id, asset_id)
);

create table app.order (
    order_id uuid,
    account_id uuid,
    market_id text,
    side text,
    quantity numeric,
    price numeric,
    status text,
    fill_quantity numeric,
    fill_price numeric,
    timestamp timestamptz,
    PRIMARY KEY (order_id)
);


create table app.trade (
    trade_id uuid,
    market_id text,
    buy_order_id uuid,
    sell_order_id uuid,
    side text,
    quantity numeric,
    price numeric,
    timestamp timestamptz,
    PRIMARY KEY (trade_id)
);