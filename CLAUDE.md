# CLAUDE.md - Uber Arrival Delay Prediction System

## Project Overview

This is a **Data Science / Machine Learning** project focused on predicting Uber driver arrival delays,
diagnosing delay root causes (technical issues, driver lethargy, traffic), analyzing customer rating
behavior, and building a robust data preprocessing pipeline that handles missing geospatial values,
outliers, duplicates, and feature imputation using ML-based techniques.

## Tech Stack

- **Language**: Python 3.10+
- **Core Libraries**: pandas, numpy, scikit-learn, xgboost, lightgbm, catboost
- **Geospatial**: geopy, folium, shapely
- **Visualization**: matplotlib, seaborn, plotly
- **Deep Learning** (optional): tensorflow / pytorch (for LSTM-based delay forecasting)
- **Notebook Environment**: Jupyter Notebook / JupyterLab
- **Version Control**: Git

## Directory Structure

```
Dataa/
├── CLAUDE.md                  # This file - project guidelines
├── plan.md                    # Implementation roadmap & milestones
├── system.md                  # System architecture & design
├── datasets/
│   ├── archive/               # Original Kaggle datasets (read-only)
│   │   ├── Driver App Analytics.csv
│   │   └── Driver Payment.csv
│   ├── synthetic/             # Generated synthetic dataset
│   │   └── uber_rides_dataset.csv
│   ├── processed/             # Cleaned & preprocessed data
│   └── interim/               # Intermediate processing outputs
├── notebooks/
│   ├── 01_eda.ipynb           # Exploratory Data Analysis
│   ├── 02_preprocessing.ipynb # Data cleaning & imputation
│   ├── 03_feature_eng.ipynb   # Feature engineering
│   ├── 04_modeling.ipynb      # Model training & evaluation
│   └── 05_analysis.ipynb      # Delay cause & customer behavior analysis
├── src/
│   ├── data/                  # Data loading & preprocessing modules
│   ├── features/              # Feature engineering modules
│   ├── models/                # ML model definitions & training
│   └── utils/                 # Utility functions
├── models/                    # Saved trained models (.pkl, .joblib)
├── reports/                   # Generated analysis reports & figures
└── requirements.txt           # Python dependencies
```

## Coding Standards

- Use **snake_case** for variables, functions, and file names
- Use **PascalCase** for class names
- Maximum line length: 120 characters
- All functions must have docstrings (NumPy style)
- Use type hints for function signatures
- Notebooks: restart kernel and run all cells before committing
- Random seeds: always set `random_state=42` for reproducibility

## Key Datasets

### Original Kaggle Data
- **Driver App Analytics.csv**: GPS telemetry, device info, online status, speed, event types
- **Driver Payment.csv**: Trip payment classifications, fare breakdowns, timestamps

### Synthetic Dataset (uber_rides_dataset.csv)
- 5000+ ride records with intentional missing values, outliers, and duplicates
- Features: trip details, geospatial coordinates, delay metrics, driver behavior,
  customer ratings, traffic conditions, weather, and technical issue flags

## Data Preprocessing Rules

1. **Never modify original datasets** in `datasets/archive/` - treat as read-only
2. Save all processed data to `datasets/processed/`
3. Log all imputation decisions with before/after statistics
4. Document every dropped feature with justification
5. Preserve data lineage - track which rows were modified and why

## Model Training Rules

1. Always use train/validation/test split (70/15/15)
2. Apply cross-validation (5-fold minimum) for model selection
3. Log all hyperparameters and metrics using structured output
4. Save models with versioned filenames: `model_name_v{version}_{date}.pkl`
5. Compare against a baseline model before claiming improvements

## Git Conventions

- Branch naming: `feature/`, `fix/`, `data/`, `experiment/`
- Commit messages: imperative mood, prefix with category
  - `data: add synthetic dataset generation`
  - `model: implement XGBoost delay classifier`
  - `preprocess: add geospatial imputation pipeline`
- Never commit datasets larger than 50MB to git (use .gitignore)
- Never commit trained model files (use .gitignore)

## Important Notes

- All geospatial coordinates are in WGS84 (EPSG:4326) format
- Timestamps should be normalized to UTC before any analysis
- The Kaggle reference data is from New Zealand (City ID: 1679, Currency: NZD)
- Synthetic data simulates a multi-city Uber operation
