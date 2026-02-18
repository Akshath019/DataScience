# system.md - System Architecture & Design

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                UBER ARRIVAL DELAY PREDICTION SYSTEM                     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌──────────┐   ┌──────────────┐   ┌──────────────┐   ┌────────────┐  │
│  │  DATA     │──>│ PREPROCESSING│──>│   FEATURE    │──>│   MODEL    │  │
│  │ INGESTION │   │   PIPELINE   │   │ ENGINEERING  │   │  TRAINING  │  │
│  └──────────┘   └──────────────┘   └──────────────┘   └────────────┘  │
│       │                │                   │                  │         │
│       v                v                   v                  v         │
│  ┌──────────┐   ┌──────────────┐   ┌──────────────┐   ┌────────────┐  │
│  │  RAW     │   │  CLEANED     │   │  FEATURE     │   │ PREDICTION │  │
│  │  DATA    │   │  DATA        │   │  STORE       │   │  & ANALYSIS│  │
│  └──────────┘   └──────────────┘   └──────────────┘   └────────────┘  │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

### 1. Data Ingestion Layer

```
┌─────────────────────────────────────┐
│         DATA INGESTION              │
├─────────────────────────────────────┤
│                                     │
│  Sources:                           │
│  ├── Kaggle: Driver App Analytics   │
│  ├── Kaggle: Driver Payment         │
│  └── Synthetic: uber_rides_dataset  │
│                                     │
│  Format Detection:                  │
│  ├── CSV Parser                     │
│  ├── Schema Validator               │
│  └── Data Type Inferrer             │
│                                     │
│  Output: Raw DataFrames             │
└─────────────────────────────────────┘
```

**Responsibilities:**
- Load CSV files with proper encoding detection
- Infer and validate schema (column types, constraints)
- Detect categorical vs numerical features automatically
- Log data shape, types, and initial quality metrics

**Auto Type Detection Logic:**
```
For each column:
  1. If unique values < 5% of total rows AND dtype is object → Categorical
  2. If dtype is int/float → Numerical
  3. If parseable as datetime → Temporal
  4. If values match lat/lng range → Geospatial
  5. If dtype is object AND unique values > 50% → Text/ID (consider dropping)
```

---

### 2. Preprocessing Pipeline

```
┌─────────────────────────────────────────────────────────────────────┐
│                    PREPROCESSING PIPELINE                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Stage 1: DUPLICATE DETECTION                                       │
│  ├── Exact duplicate removal                                        │
│  ├── Near-duplicate detection (geospatial + temporal proximity)     │
│  └── Log: {removed_count, duplicate_groups}                         │
│                                                                     │
│  Stage 2: MISSING VALUE ANALYSIS                                    │
│  ├── Calculate % missing per feature                                │
│  ├── Classify: MCAR / MAR / MNAR (Little's MCAR test)              │
│  ├── Decision Matrix:                                               │
│  │   ├── < 5% missing → Simple imputation (mean/median/mode)       │
│  │   ├── 5-30% missing → ML-based imputation                       │
│  │   ├── 30-60% missing → Advanced ML imputation + flag column     │
│  │   └── > 60% missing → Evaluate feature importance, drop if low  │
│  └── Log: {feature, pct_missing, pattern, action_taken}             │
│                                                                     │
│  Stage 3: IMPUTATION ENGINE                                         │
│  ├── Geospatial Imputer                                             │
│  │   ├── Centroid method (zone-level median lat/lng)                │
│  │   ├── KNN Spatial (k=5 nearest trips by time + location)        │
│  │   └── Reverse geocode validation                                 │
│  ├── Numerical Imputer                                              │
│  │   ├── Statistical: Mean, Median, Mode                            │
│  │   ├── ML-based: KNN, Iterative (MICE), Random Forest            │
│  │   └── Selection: cross-validate each, pick lowest error          │
│  └── Categorical Imputer                                            │
│      ├── Mode imputation                                            │
│      ├── ML classifier prediction                                   │
│      └── Frequency-based imputation                                 │
│                                                                     │
│  Stage 4: OUTLIER HANDLING                                          │
│  ├── Statistical: IQR (1.5x), Z-score (|z| > 3)                   │
│  ├── ML-based: Isolation Forest, DBSCAN (geospatial)               │
│  ├── Domain rules: speed ∈ [0, 200], delay ∈ [-10, 120] min       │
│  ├── Action: {remove | cap | flag}                                  │
│  └── Log: {feature, method, outlier_count, action}                  │
│                                                                     │
│  Stage 5: ENCODING                                                  │
│  ├── Ordinal: LabelEncoder (delay_category, traffic_level)         │
│  ├── Nominal: OneHotEncoder (weather, vehicle_type)                │
│  ├── High-cardinality: TargetEncoder (city, zone_id)               │
│  └── Binary: as-is (is_peak_hour, gps_failure)                     │
│                                                                     │
│  Stage 6: FEATURE REMOVAL                                           │
│  ├── Remove zero-variance features                                  │
│  ├── Remove highly correlated pairs (|r| > 0.95)                   │
│  ├── Remove ID columns (trip_id, etc.)                              │
│  └── Log: {feature, reason_for_removal}                             │
│                                                                     │
│  Stage 7: RELIABILITY VALIDATION                                    │
│  ├── Distribution comparison (KS test: before vs after)             │
│  ├── Imputation accuracy (mask 10% known values, predict, measure)  │
│  ├── Correlation structure preservation check                       │
│  └── Generate quality report                                        │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 3. Feature Engineering Module

```
┌─────────────────────────────────────────────────────────────┐
│              FEATURE ENGINEERING                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Temporal Features:                                         │
│  ├── hour_of_day, day_of_week, month                       │
│  ├── is_weekend, is_holiday, is_rush_hour                  │
│  ├── minutes_since_midnight                                │
│  └── time_since_last_trip (per driver)                     │
│                                                             │
│  Driver Behavior Features:                                  │
│  ├── rolling_avg_delay_10trips                             │
│  ├── delay_trend (slope of last N delays)                  │
│  ├── consistency_score (std of delays)                     │
│  ├── lethargy_index (delay increase within shift)          │
│  ├── trips_completed_today                                 │
│  ├── hours_online_today                                    │
│  └── acceptance_rate_last_24h                              │
│                                                             │
│  Customer Features:                                         │
│  ├── rating_deviation_from_driver_avg                      │
│  ├── customer_rating_consistency (std of ratings)          │
│  ├── harsh_rater_flag (>2σ below mean ratings)            │
│  ├── review_sentiment_score                                │
│  └── customer_trip_count (experience level)                │
│                                                             │
│  Geospatial Features:                                       │
│  ├── pickup_zone_id, dropoff_zone_id                       │
│  ├── trip_distance_km (haversine)                          │
│  ├── distance_to_city_center                               │
│  ├── route_directness_ratio                                │
│  └── zone_historical_avg_delay                             │
│                                                             │
│  Interaction Features:                                      │
│  ├── driver_exp × traffic_level                            │
│  ├── hour × weather_severity                               │
│  ├── distance × traffic_level                              │
│  └── surge × delay_history                                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

### 4. Model Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                      MODEL LAYER                                    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  MODEL A: Delay Prediction (Regression + Classification)            │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │ Input Features → [StandardScaler] →                      │       │
│  │                                                          │       │
│  │  ┌─────────┐  ┌──────────┐  ┌─────────┐  ┌──────────┐ │       │
│  │  │ Linear  │  │ Random   │  │ XGBoost │  │ LightGBM │ │       │
│  │  │ Reg     │  │ Forest   │  │         │  │          │ │       │
│  │  └────┬────┘  └────┬─────┘  └────┬────┘  └────┬─────┘ │       │
│  │       └─────────────┴─────────────┴─────────────┘       │       │
│  │                         │                                │       │
│  │                   ┌─────┴─────┐                         │       │
│  │                   │ STACKING  │                         │       │
│  │                   │ META-     │                         │       │
│  │                   │ LEARNER   │                         │       │
│  │                   └─────┬─────┘                         │       │
│  │                         │                                │       │
│  │                   delay_minutes                          │       │
│  │                   delay_category                         │       │
│  └─────────────────────────────────────────────────────────┘       │
│                                                                     │
│  MODEL B: Root Cause Classifier (Multi-class)                       │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │ Delay Features + Context →                               │       │
│  │                                                          │       │
│  │  Classes: [technical_issue, driver_lethargy,             │       │
│  │            traffic, weather, other]                       │       │
│  │                                                          │       │
│  │  Models: Random Forest, XGBoost, SVM                     │       │
│  │  Interpretability: SHAP values per prediction            │       │
│  └─────────────────────────────────────────────────────────┘       │
│                                                                     │
│  MODEL C: Customer Behavior Analyzer                                │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │ Customer Rating History →                                │       │
│  │                                                          │       │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │       │
│  │  │ Isolation    │  │ K-Means      │  │ LOF          │  │       │
│  │  │ Forest       │  │ Clustering   │  │ (Local       │  │       │
│  │  │ (Anomaly)    │  │ (Segments)   │  │  Outlier)    │  │       │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │       │
│  │                                                          │       │
│  │  Output: normal / harsh_rater / lenient_rater           │       │
│  └─────────────────────────────────────────────────────────┘       │
│                                                                     │
│  MODEL D: Missing Value Predictor (Meta-Model)                      │
│  ┌─────────────────────────────────────────────────────────┐       │
│  │ Train on complete data (mask known values) →             │       │
│  │                                                          │       │
│  │  ┌──────────────────┐  ┌──────────────────┐             │       │
│  │  │ Lat/Lng Predictor│  │ Category Predict │             │       │
│  │  │ (KNN + RF)       │  │ (RF Classifier)  │             │       │
│  │  └──────────────────┘  └──────────────────┘             │       │
│  │                                                          │       │
│  │  Validation: Compare with statistical imputation         │       │
│  │  Metric: MAE for coordinates, F1 for categories         │       │
│  └─────────────────────────────────────────────────────────┘       │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 5. Evaluation & Analysis Module

```
┌─────────────────────────────────────────────────────────────┐
│              EVALUATION & ANALYSIS                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Model Evaluation:                                          │
│  ├── Regression: RMSE, MAE, R², MAPE                       │
│  ├── Classification: Accuracy, Precision, Recall, F1       │
│  ├── AUC-ROC curves (per class for multi-class)            │
│  ├── Confusion matrices                                    │
│  ├── Cross-validation (5-fold stratified)                  │
│  └── Learning curves (train vs validation)                 │
│                                                             │
│  Interpretability:                                          │
│  ├── SHAP summary plots                                    │
│  ├── SHAP force plots (individual predictions)             │
│  ├── Feature importance rankings                           │
│  └── Partial dependence plots                              │
│                                                             │
│  Business Analysis:                                         │
│  ├── Delay distribution by root cause                      │
│  ├── Driver performance heatmaps                           │
│  ├── Customer fairness scoring                             │
│  ├── Temporal delay patterns                               │
│  ├── Geographic delay hotspots                             │
│  └── Recommendations dashboard                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
Raw CSVs
   │
   ├── Driver App Analytics.csv ──┐
   ├── Driver Payment.csv ────────┤
   └── uber_rides_dataset.csv ────┘
                                  │
                          ┌───────▼────────┐
                          │  Data Loader   │
                          │  + Schema      │
                          │  Validation    │
                          └───────┬────────┘
                                  │
                          ┌───────▼────────┐
                          │  Duplicate     │
                          │  Removal       │
                          └───────┬────────┘
                                  │
                          ┌───────▼────────┐
                          │  Missing Value │
                          │  Analysis      │──── Report: missingness_report.csv
                          └───────┬────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
              ┌─────▼─────┐ ┌────▼────┐ ┌─────▼──────┐
              │ Geospatial│ │Numerical│ │Categorical │
              │ Imputer   │ │ Imputer │ │  Imputer   │
              └─────┬─────┘ └────┬────┘ └─────┬──────┘
                    │            │             │
                    └─────────────┼─────────────┘
                                  │
                          ┌───────▼────────┐
                          │  Outlier       │
                          │  Handler       │
                          └───────┬────────┘
                                  │
                          ┌───────▼────────┐
                          │  Encoder       │
                          │  (Cat→Num)     │
                          └───────┬────────┘
                                  │
                          ┌───────▼────────┐
                          │  Reliability   │
                          │  Validator     │──── Report: quality_report.csv
                          └───────┬────────┘
                                  │
                          ┌───────▼────────┐
                          │  Feature       │
                          │  Engineering   │
                          └───────┬────────┘
                                  │
                    ┌─────────────┼─────────────┐─────────────┐
                    │             │             │             │
              ┌─────▼─────┐ ┌────▼────┐ ┌─────▼─────┐ ┌────▼─────┐
              │ Delay     │ │ Cause   │ │ Customer  │ │ Missing  │
              │ Predictor │ │Classify │ │ Analyzer  │ │ Val Pred │
              └─────┬─────┘ └────┬────┘ └─────┬─────┘ └────┬─────┘
                    │            │             │             │
                    └─────────────┴─────────────┴─────────────┘
                                        │
                                ┌───────▼────────┐
                                │  Analysis &    │
                                │  Visualization │
                                └────────────────┘
```

---

## Technology Stack Details

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Data Processing | pandas, numpy | DataFrame operations, numerical computing |
| ML Models | scikit-learn | Base models, preprocessing, evaluation |
| Gradient Boosting | xgboost, lightgbm, catboost | High-performance tree models |
| Geospatial | geopy, folium | Distance calculation, map visualization |
| Imputation | sklearn.impute, fancyimpute | KNN, MICE, iterative imputation |
| Visualization | matplotlib, seaborn, plotly | Static and interactive plots |
| Interpretability | shap, lime | Model explanation |
| Statistics | scipy.stats | Statistical tests, distributions |
| NLP (optional) | nltk, textblob | Review sentiment analysis |

---

## Dataset Schema (uber_rides_dataset.csv)

| Column | Type | Description | Missing% | Imputation Method |
|--------|------|-------------|----------|-------------------|
| trip_id | string | Unique trip identifier | 0% | N/A |
| driver_id | string | Driver identifier | 0% | N/A |
| customer_id | string | Customer identifier | 0% | N/A |
| request_timestamp | datetime | When ride was requested | 0% | N/A |
| pickup_timestamp | datetime | When driver arrived at pickup | 2% | Interpolation |
| dropoff_timestamp | datetime | When trip ended | 3% | Interpolation |
| estimated_arrival_min | float | ETA given to customer | 1% | Median |
| actual_arrival_min | float | Actual time to pickup | 0% | N/A (target related) |
| delay_minutes | float | actual - estimated | 0% | Computed |
| delay_category | string | none/low/medium/high/severe | 0% | Computed |
| pickup_latitude | float | Pickup lat | 8% | Centroid + KNN |
| pickup_longitude | float | Pickup lng | 8% | Centroid + KNN |
| dropoff_latitude | float | Dropoff lat | 10% | Centroid + KNN |
| dropoff_longitude | float | Dropoff lng | 10% | Centroid + KNN |
| city | string | City name | 2% | Mode per zone |
| zone_id | string | Area zone | 5% | Reverse geocode |
| trip_distance_km | float | Trip distance | 4% | Haversine calc |
| vehicle_type | string | UberX/XL/Black/Pool | 1% | Mode |
| driver_rating | float | Driver's overall rating | 3% | Mean per driver |
| driver_experience_months | int | Months as driver | 2% | Median |
| driver_total_trips | int | Lifetime trips | 2% | Median |
| driver_acceptance_rate | float | % trips accepted | 5% | Mean per driver |
| driver_cancellation_rate | float | % trips cancelled | 5% | Mean per driver |
| driver_avg_speed_kmh | float | Average speed | 7% | KNN |
| driver_online_hours_today | float | Hours online today | 6% | Median |
| driver_trips_today | int | Trips completed today | 4% | Median |
| customer_rating_given | float | Rating customer gave | 15% | ML classifier |
| customer_historical_avg_rating | float | Customer's avg rating | 8% | Mean |
| customer_total_trips | int | Customer's lifetime trips | 3% | Median |
| review_sentiment_score | float | NLP sentiment (-1 to 1) | 25% | ML predictor |
| traffic_level | string | low/medium/high/severe | 3% | Mode per hour+zone |
| surge_multiplier | float | Surge pricing factor | 2% | Median per hour |
| weather_condition | string | clear/rain/fog/snow/storm | 4% | Mode per day |
| temperature_celsius | float | Temperature | 6% | Mean per day |
| is_peak_hour | bool | Rush hour flag | 0% | Computed |
| is_weekend | bool | Weekend flag | 0% | Computed |
| app_version | string | Driver app version | 1% | Mode |
| device_os | string | iOS/Android | 1% | Mode |
| gps_failure | bool | GPS issue flag | 0% | N/A |
| app_crash | bool | App crashed during trip | 0% | N/A |
| network_issue | bool | Connectivity problem | 0% | N/A |
| delay_reason | string | Root cause of delay | 20% | Target for Model B |
| speed_gps | float | Speed from GPS | 5% | Ref: Kaggle data |
| fare_amount | float | Trip fare | 2% | Regression |
| tip_amount | float | Tip given | 12% | ML predictor |
| payment_type | string | card/cash/wallet | 1% | Mode |

---

## Algorithms Used (Summary)

### Preprocessing & Imputation
- KNN Imputer
- Iterative Imputer (MICE)
- Random Forest Regressor/Classifier (for value prediction)
- DBSCAN (geospatial outlier detection)
- Isolation Forest (multivariate outlier detection)
- Little's MCAR Test (missingness classification)

### Supervised Learning
- Linear Regression
- Logistic Regression
- Decision Tree (Classifier + Regressor)
- Random Forest (Classifier + Regressor)
- Gradient Boosting (Classifier + Regressor)
- XGBoost
- LightGBM
- CatBoost
- Support Vector Machine (SVM)
- Stacking Ensemble

### Unsupervised Learning
- K-Means Clustering (customer segmentation)
- DBSCAN (geospatial clustering)
- Isolation Forest (anomaly detection)
- Local Outlier Factor (LOF)
- PCA (dimensionality reduction for visualization)

### Feature Selection
- Mutual Information
- Recursive Feature Elimination (RFE)
- LASSO (L1 regularization)
- Tree-based feature importance

### Evaluation & Interpretation
- SHAP (SHapley Additive exPlanations)
- Partial Dependence Plots
- Learning Curves
- Cross-Validation (Stratified K-Fold)
