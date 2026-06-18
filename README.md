# Columbia Basin Research Website - Interactive Visualizations Demonstration
Live deployment: [CBR Demo](https://uw-research-website-demo.vercel.app/)

A Next.js web application for visualizing adult salmonid passage data at Bonneville Dam. Built as a demo for the University of Washington's Columbia Basin Research (CBR).

## Features

- Daily adult fish passage counts for 2025 by species
- Optional 10-year average overlay
- Data served from a PostgreSQL database

## Tech Stack

- [Next.js 16](https://nextjs.org/) — React framework
- [Highcharts](https://www.highcharts.com/) — charting library
- [PostgreSQL](https://www.postgresql.org/) — database
- [Docker](https://www.docker.com/) — runs the database locally
- [postgres.js](https://github.com/porsager/postgres) — database client

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Python](https://www.python.org/) (v3.8+)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp .env.local.example .env.local
```

The default values in `.env.local.example` match the Docker configuration below, so no changes are needed if you use Docker as-is.

### 3. Start the database

```bash
docker compose up -d
```

This starts a PostgreSQL container on port 5432 and automatically creates the `adult_passage` table from `schema.sql`.

### 4. Load the data

Set up a Python virtual environment and run the ETL script:

```bash
python -m venv .venv

# macOS/Linux
source .venv/bin/activate

# Windows
.\.venv\Scripts\Activate.ps1

pip install pandas psycopg2-binary python-dotenv
python csv-etl-to-postgre.py
```

This reads `data/adultDaily_All_BON_2025_10YearAvg.csv` and loads it into the database.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Data

Passage count data is sourced from the [Columbia Basin Research DART](https://www.cbr.washington.edu/dart) (Data Access in Real Time) project at the University of Washington.
