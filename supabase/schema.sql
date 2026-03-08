-- Bridge Radar Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Sources table
CREATE TABLE IF NOT EXISTS sources (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text NOT NULL,
  url text NOT NULL,
  source_type text NOT NULL, -- newsroom | blog | rss | regulator | research | media
  parser_type text NOT NULL, -- rss | html | json
  is_active boolean DEFAULT true,
  refresh_minutes int DEFAULT 30,
  last_fetched_at timestamptz,
  health_status text DEFAULT 'unknown', -- healthy | error | timeout | unknown
  error_message text,
  created_at timestamptz DEFAULT now()
);

-- Articles table
CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  source_id uuid REFERENCES sources(id) ON DELETE CASCADE,
  url text UNIQUE NOT NULL,
  title text NOT NULL,
  raw_content text,
  summary text,
  author text,
  published_at timestamptz,
  language text DEFAULT 'en',
  created_at timestamptz DEFAULT now()
);

-- Clusters table
CREATE TABLE IF NOT EXISTS clusters (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  canonical_title text,
  created_at timestamptz DEFAULT now()
);

-- Companies table
CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  company_type text NOT NULL, -- bank | exchange | payment | infra | regulator | issuer | fintech | other
  region text,
  website text,
  logo_url text,
  created_at timestamptz DEFAULT now()
);

-- Events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id uuid REFERENCES articles(id) ON DELETE CASCADE,
  event_type text NOT NULL,
  why_it_matters text,
  business_opportunity text,
  confidence numeric DEFAULT 0,
  importance_score numeric DEFAULT 0,
  cluster_id uuid REFERENCES clusters(id),
  region text[],
  created_at timestamptz DEFAULT now()
);

-- Event Companies junction
CREATE TABLE IF NOT EXISTS event_companies (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id uuid REFERENCES events(id) ON DELETE CASCADE,
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE,
  role text
);

-- Event Themes junction
CREATE TABLE IF NOT EXISTS event_themes (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id uuid REFERENCES events(id) ON DELETE CASCADE,
  theme text NOT NULL
);

-- Saved items
CREATE TABLE IF NOT EXISTS saved_items (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id text NOT NULL,
  event_id uuid REFERENCES events(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(session_id, event_id)
);

-- Ingestion logs
CREATE TABLE IF NOT EXISTS ingestion_logs (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  source_id uuid REFERENCES sources(id) ON DELETE CASCADE,
  status text NOT NULL, -- success | error | skip
  articles_found int DEFAULT 0,
  articles_new int DEFAULT 0,
  message text,
  created_at timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_articles_published_at ON articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_source_id ON articles(source_id);
CREATE INDEX IF NOT EXISTS idx_events_importance ON events(importance_score DESC);
CREATE INDEX IF NOT EXISTS idx_events_created_at ON events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_events_event_type ON events(event_type);
CREATE INDEX IF NOT EXISTS idx_event_companies_event_id ON event_companies(event_id);
CREATE INDEX IF NOT EXISTS idx_event_companies_company_id ON event_companies(company_id);
CREATE INDEX IF NOT EXISTS idx_event_themes_event_id ON event_themes(event_id);
CREATE INDEX IF NOT EXISTS idx_event_themes_theme ON event_themes(theme);
CREATE INDEX IF NOT EXISTS idx_ingestion_logs_source_id ON ingestion_logs(source_id);
CREATE INDEX IF NOT EXISTS idx_ingestion_logs_created_at ON ingestion_logs(created_at DESC);

-- Full text search index on articles
CREATE INDEX IF NOT EXISTS idx_articles_title_fts ON articles USING gin(to_tsvector('english', title));

-- Seed data: Sources
INSERT INTO sources (name, url, source_type, parser_type, refresh_minutes) VALUES
('CoinDesk', 'https://www.coindesk.com/arc/outboundfeeds/rss/', 'media', 'rss', 15),
('The Block', 'https://www.theblock.co/rss.xml', 'media', 'rss', 15),
('Coinbase Blog', 'https://www.coinbase.com/blog/landing-page-data.json', 'blog', 'json', 30),
('Circle Blog', 'https://www.circle.com/blog/rss.xml', 'blog', 'rss', 30),
('Ripple Blog', 'https://ripple.com/insights/rss/', 'blog', 'rss', 30),
('Fireblocks Blog', 'https://www.fireblocks.com/blog/feed/', 'blog', 'rss', 60),
('Chainalysis Blog', 'https://www.chainalysis.com/blog/rss/', 'blog', 'rss', 60),
('Visa Newsroom', 'https://www.visa.com/newsroom/rss.xml', 'newsroom', 'rss', 60),
('Mastercard Newsroom', 'https://www.mastercard.com/news/rss/', 'newsroom', 'rss', 60),
('PayPal Newsroom', 'https://newsroom.paypal-corp.com/rss/', 'newsroom', 'rss', 60),
('Stripe Blog', 'https://stripe.com/blog/rss', 'blog', 'rss', 60),
('Kraken Blog', 'https://blog.kraken.com/feed', 'blog', 'rss', 30),
('Binance Blog', 'https://www.binance.com/en/feed', 'blog', 'rss', 30),
('Decrypt', 'https://decrypt.co/feed', 'media', 'rss', 15),
('The Defiant', 'https://thedefiant.io/api/feeds/rss.xml', 'media', 'rss', 20),
('Blockworks', 'https://blockworks.co/feed/', 'media', 'rss', 15),
('Four Pillars', 'https://4pillars.io/en/feed', 'research', 'rss', 60),
('Messari', 'https://messari.io/rss/news.xml', 'research', 'rss', 30),
('a16z Crypto', 'https://a16zcrypto.com/posts/rss.xml', 'research', 'rss', 60),
('MAS News', 'https://www.mas.gov.sg/news/rss', 'regulator', 'rss', 120)
ON CONFLICT DO NOTHING;

-- Seed data: Companies
INSERT INTO companies (name, slug, company_type, region) VALUES
('Visa', 'visa', 'payment', 'US'),
('Mastercard', 'mastercard', 'payment', 'US'),
('Stripe', 'stripe', 'payment', 'US'),
('PayPal', 'paypal', 'payment', 'US'),
('Coinbase', 'coinbase', 'exchange', 'US'),
('Binance', 'binance', 'exchange', 'Global'),
('Kraken', 'kraken', 'exchange', 'US'),
('Circle', 'circle', 'issuer', 'US'),
('Ripple', 'ripple', 'infra', 'US'),
('Fireblocks', 'fireblocks', 'infra', 'US'),
('Chainalysis', 'chainalysis', 'infra', 'US'),
('JPMorgan', 'jpmorgan', 'bank', 'US'),
('Goldman Sachs', 'goldman-sachs', 'bank', 'US'),
('BlackRock', 'blackrock', 'bank', 'US'),
('Fidelity', 'fidelity', 'bank', 'US'),
('Robinhood', 'robinhood', 'fintech', 'US'),
('Anchorage Digital', 'anchorage-digital', 'infra', 'US'),
('Paxos', 'paxos', 'issuer', 'US'),
('Tether', 'tether', 'issuer', 'Global'),
('OKX', 'okx', 'exchange', 'APAC')
ON CONFLICT DO NOTHING;
