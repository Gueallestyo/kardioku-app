from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base

# URL TRANSACTION POOLER SUPABASE (PORT 6543)
SQLALCHEMY_DATABASE_URL = "postgresql+psycopg2://postgres.btthwclwgwyrggafkqsw:mBiH0qMtD8PtfykK@aws-0-ap-northeast-1.pooler.supabase.com/postgres"

# Membuat penghubung Python dengan PostgreSQL Supabase (sslmode require)
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"sslmode": "require"}
)

# Membuat sesi komunikasi
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Fondasi dasar untuk membuat tabel otomatis
Base = declarative_base()

print("Koneksi ke arsitektur database Supabase Kardioku berhasil disiapkan!")