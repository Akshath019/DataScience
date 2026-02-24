// ============================================================
// Mock Data — derived from uber_rides_dataset.csv statistics
// 5,304 records | 46 features | 5 NZ cities | 2022
// ============================================================

// ── Summary KPIs ────────────────────────────────────────────
export const summary = {
  totalTrips: 5304,
  totalDrivers: 120,
  totalCustomers: 800,
  totalCities: 5,
  avgDelay: 4.2,
  pctDelayed: 45.0,
  lethargicDriverCount: 18,
  harshRaterCount: 80,
  technicalIssues: 312,
  avgDriverRating: 4.38,
  dataQualityBefore: 73.2,
  dataQualityAfter: 98.1,
  totalDuplicates: 104,
  totalOutliers: 52,
}

// ── Delay Categories ────────────────────────────────────────
export const delayCategories = [
  { name: 'No Delay', value: 2917, pct: 55.0, color: '#10B981' },
  { name: 'Low (1–3m)', value: 1061, pct: 20.0, color: '#3B82F6' },
  { name: 'Medium (3–7m)', value: 795, pct: 15.0, color: '#F59E0B' },
  { name: 'High (7–12m)', value: 371, pct: 7.0, color: '#F97316' },
  { name: 'Severe (>12m)', value: 159, pct: 3.0, color: '#EF4444' },
]

// ── Root Cause Distribution ──────────────────────────────────
export const rootCauses = [
  { name: 'Traffic', value: 952, pct: 40.0, color: '#F59E0B' },
  { name: 'Driver Lethargy', value: 595, pct: 25.0, color: '#EF4444' },
  { name: 'Technical Issue', value: 476, pct: 20.0, color: '#8B5CF6' },
  { name: 'Weather', value: 238, pct: 10.0, color: '#3B82F6' },
  { name: 'Other', value: 119, pct: 5.0, color: '#6B7280' },
]

// ── Hourly Delay Pattern ─────────────────────────────────────
export const hourlyDelay = [
  { hour: '0h', avgDelay: 2.8, trips: 98 },
  { hour: '1h', avgDelay: 2.2, trips: 67 },
  { hour: '2h', avgDelay: 1.8, trips: 43 },
  { hour: '3h', avgDelay: 1.5, trips: 31 },
  { hour: '4h', avgDelay: 1.9, trips: 48 },
  { hour: '5h', avgDelay: 2.4, trips: 87 },
  { hour: '6h', avgDelay: 3.8, trips: 168 },
  { hour: '7h', avgDelay: 6.2, trips: 289 },
  { hour: '8h', avgDelay: 7.1, trips: 312 },
  { hour: '9h', avgDelay: 5.8, trips: 267 },
  { hour: '10h', avgDelay: 3.2, trips: 198 },
  { hour: '11h', avgDelay: 2.9, trips: 187 },
  { hour: '12h', avgDelay: 3.5, trips: 221 },
  { hour: '13h', avgDelay: 3.1, trips: 209 },
  { hour: '14h', avgDelay: 2.8, trips: 192 },
  { hour: '15h', avgDelay: 3.4, trips: 215 },
  { hour: '16h', avgDelay: 4.7, trips: 278 },
  { hour: '17h', avgDelay: 6.8, trips: 334 },
  { hour: '18h', avgDelay: 7.4, trips: 356 },
  { hour: '19h', avgDelay: 6.1, trips: 298 },
  { hour: '20h', avgDelay: 4.2, trips: 234 },
  { hour: '21h', avgDelay: 3.7, trips: 201 },
  { hour: '22h', avgDelay: 3.2, trips: 167 },
  { hour: '23h', avgDelay: 2.9, trips: 132 },
]

// ── Monthly Trend ────────────────────────────────────────────
export const monthlyTrend = [
  { month: 'Jan', avgDelay: 3.8, trips: 432, lethargyCases: 42 },
  { month: 'Feb', avgDelay: 4.1, trips: 390, lethargyCases: 38 },
  { month: 'Mar', avgDelay: 3.9, trips: 445, lethargyCases: 45 },
  { month: 'Apr', avgDelay: 4.5, trips: 468, lethargyCases: 52 },
  { month: 'May', avgDelay: 5.2, trips: 423, lethargyCases: 61 },
  { month: 'Jun', avgDelay: 6.1, trips: 401, lethargyCases: 74 },
  { month: 'Jul', avgDelay: 6.8, trips: 412, lethargyCases: 82 },
  { month: 'Aug', avgDelay: 6.3, trips: 398, lethargyCases: 76 },
  { month: 'Sep', avgDelay: 5.1, trips: 441, lethargyCases: 58 },
  { month: 'Oct', avgDelay: 4.2, trips: 462, lethargyCases: 47 },
  { month: 'Nov', avgDelay: 3.7, trips: 478, lethargyCases: 39 },
  { month: 'Dec', avgDelay: 4.0, trips: 554, lethargyCases: 44 },
]

// ── City Performance ─────────────────────────────────────────
export const cityStats = [
  { city: 'Auckland', trips: 1421, avgDelay: 5.1, color: '#3B82F6' },
  { city: 'Wellington', trips: 1089, avgDelay: 4.8, color: '#8B5CF6' },
  { city: 'Christchurch', trips: 987, avgDelay: 3.9, color: '#10B981' },
  { city: 'Hamilton', trips: 934, avgDelay: 4.2, color: '#F59E0B' },
  { city: 'Tauranga', trips: 873, avgDelay: 3.7, color: '#EF4444' },
]

// ── Recent Flagged Trips ─────────────────────────────────────
export const flaggedTrips = [
  { trip_id: 'TRIP_005001', driver_id: 'DRV_0037', city: 'Auckland', delay_minutes: 13.5, delay_category: 'severe', delay_reason: 'driver_lethargy', customer_rating_given: 1.5, traffic_level: 'severe', weather_condition: 'rain', fare_amount: 45.92, vehicle_type: 'UberBlack' },
  { trip_id: 'TRIP_001847', driver_id: 'DRV_0045', city: 'Wellington', delay_minutes: 9.4, delay_category: 'high', delay_reason: 'driver_lethargy', customer_rating_given: 1.5, traffic_level: 'high', weather_condition: 'rain', fare_amount: 18.32, vehicle_type: 'UberX' },
  { trip_id: 'TRIP_004102', driver_id: 'DRV_0072', city: 'Hamilton', delay_minutes: 7.1, delay_category: 'high', delay_reason: 'traffic', customer_rating_given: 2.5, traffic_level: 'high', weather_condition: 'fog', fare_amount: 22.10, vehicle_type: 'UberXL' },
  { trip_id: 'TRIP_003756', driver_id: 'DRV_0055', city: 'Christchurch', delay_minutes: 11.2, delay_category: 'high', delay_reason: 'weather', customer_rating_given: 4.9, traffic_level: 'severe', weather_condition: 'storm', fare_amount: 31.45, vehicle_type: 'UberPool' },
  { trip_id: 'TRIP_000399', driver_id: 'DRV_0001', city: 'Auckland', delay_minutes: 4.8, delay_category: 'medium', delay_reason: 'driver_lethargy', customer_rating_given: 2.6, traffic_level: 'medium', weather_condition: 'clear', fare_amount: 14.48, vehicle_type: 'UberBlack' },
  { trip_id: 'TRIP_005265', driver_id: 'DRV_0119', city: 'Christchurch', delay_minutes: 3.1, delay_category: 'medium', delay_reason: 'other', customer_rating_given: 3.5, traffic_level: 'medium', weather_condition: 'clear', fare_amount: 21.25, vehicle_type: 'UberXL' },
  { trip_id: 'TRIP_002940', driver_id: 'DRV_0037', city: 'Auckland', delay_minutes: 8.7, delay_category: 'high', delay_reason: 'technical_issue', customer_rating_given: 2.0, traffic_level: 'low', weather_condition: 'clear', fare_amount: 19.80, vehicle_type: 'UberX' },
]

// ── Driver Profiles ──────────────────────────────────────────
export const driverProfiles = [
  { id: 'DRV_0029', city: 'Tauranga', trips: 312, rating: 4.9, avgDelay: 1.2, lethargic: false, status: 'excellent', consistencyScore: 0.92, acceptanceRate: 0.68, cancellationRate: 0.05, experienceMonths: 48 },
  { id: 'DRV_0088', city: 'Auckland', trips: 287, rating: 4.75, avgDelay: 1.9, lethargic: false, status: 'excellent', consistencyScore: 0.85, acceptanceRate: 0.91, cancellationRate: 0.03, experienceMonths: 36 },
  { id: 'DRV_0064', city: 'Tauranga', trips: 254, rating: 4.68, avgDelay: 1.5, lethargic: false, status: 'excellent', consistencyScore: 0.91, acceptanceRate: 0.88, cancellationRate: 0.04, experienceMonths: 42 },
  { id: 'DRV_0091', city: 'Hamilton', trips: 234, rating: 4.45, avgDelay: 2.7, lethargic: false, status: 'good', consistencyScore: 0.79, acceptanceRate: 0.86, cancellationRate: 0.06, experienceMonths: 24 },
  { id: 'DRV_0103', city: 'Wellington', trips: 221, rating: 4.2, avgDelay: 5.3, lethargic: false, status: 'good', consistencyScore: 0.68, acceptanceRate: 0.78, cancellationRate: 0.09, experienceMonths: 18 },
  { id: 'DRV_0119', city: 'Christchurch', trips: 198, rating: 4.32, avgDelay: 3.1, lethargic: false, status: 'good', consistencyScore: 0.74, acceptanceRate: 0.71, cancellationRate: 0.10, experienceMonths: 9 },
  { id: 'DRV_0016', city: 'Tauranga', trips: 187, rating: 4.64, avgDelay: 0.8, lethargic: false, status: 'excellent', consistencyScore: 0.88, acceptanceRate: 0.82, cancellationRate: 0.02, experienceMonths: 60 },
  { id: 'DRV_0072', city: 'Hamilton', trips: 176, rating: 4.1, avgDelay: 6.1, lethargic: true, status: 'warning', consistencyScore: 0.45, acceptanceRate: 0.63, cancellationRate: 0.12, experienceMonths: 14 },
  { id: 'DRV_0001', city: 'Auckland', trips: 165, rating: 4.52, avgDelay: 8.2, lethargic: true, status: 'flagged', consistencyScore: 0.31, acceptanceRate: 0.69, cancellationRate: 0.11, experienceMonths: 36 },
  { id: 'DRV_0045', city: 'Wellington', trips: 154, rating: 3.8, avgDelay: 9.4, lethargic: true, status: 'flagged', consistencyScore: 0.22, acceptanceRate: 0.55, cancellationRate: 0.14, experienceMonths: 22 },
  { id: 'DRV_0037', city: 'Auckland', trips: 143, rating: 3.9, avgDelay: 7.8, lethargic: true, status: 'flagged', consistencyScore: 0.28, acceptanceRate: 0.61, cancellationRate: 0.13, experienceMonths: 15 },
  { id: 'DRV_0055', city: 'Christchurch', trips: 132, rating: 3.6, avgDelay: 11.2, lethargic: true, status: 'flagged', consistencyScore: 0.18, acceptanceRate: 0.48, cancellationRate: 0.15, experienceMonths: 8 },
]

// ── Lethargy Shift Trend ─────────────────────────────────────
export const lethargicShiftTrend = [
  { trip: 1, flaggedA: 2.1, flaggedB: 3.4, normal: 1.8 },
  { trip: 2, flaggedA: 2.8, flaggedB: 3.9, normal: 1.6 },
  { trip: 3, flaggedA: 3.9, flaggedB: 4.8, normal: 2.0 },
  { trip: 4, flaggedA: 5.2, flaggedB: 5.9, normal: 1.9 },
  { trip: 5, flaggedA: 6.8, flaggedB: 6.7, normal: 2.2 },
  { trip: 6, flaggedA: 8.1, flaggedB: 7.8, normal: 1.7 },
  { trip: 7, flaggedA: 9.4, flaggedB: 9.1, normal: 2.1 },
  { trip: 8, flaggedA: 10.8, flaggedB: 10.3, normal: 1.8 },
  { trip: 9, flaggedA: 11.5, flaggedB: 11.8, normal: 2.3 },
  { trip: 10, flaggedA: 12.9, flaggedB: 13.2, normal: 2.0 },
]

// ── Delay by Experience Bucket ───────────────────────────────
export const delayByExperience = [
  { bucket: '0–6 months', avgDelay: 7.8, drivers: 22 },
  { bucket: '6–12 months', avgDelay: 6.1, drivers: 28 },
  { bucket: '1–2 years', avgDelay: 4.2, drivers: 31 },
  { bucket: '2–4 years', avgDelay: 3.1, drivers: 24 },
  { bucket: '4+ years', avgDelay: 1.9, drivers: 15 },
]

// ── Customer Profiles ────────────────────────────────────────
export const customerProfiles = [
  { id: 'CUST_0491', trips: 210, avgRatingGiven: 1.55, ratingStd: 0.89, type: 'harsh', flagged: true },
  { id: 'CUST_0101', trips: 89, avgRatingGiven: 1.80, ratingStd: 0.72, type: 'harsh', flagged: true },
  { id: 'CUST_0678', trips: 78, avgRatingGiven: 1.50, ratingStd: 0.85, type: 'harsh', flagged: true },
  { id: 'CUST_0567', trips: 145, avgRatingGiven: 2.10, ratingStd: 0.95, type: 'harsh', flagged: true },
  { id: 'CUST_0312', trips: 56, avgRatingGiven: 2.30, ratingStd: 0.78, type: 'harsh', flagged: true },
  { id: 'CUST_0234', trips: 312, avgRatingGiven: 5.00, ratingStd: 0.10, type: 'lenient', flagged: false },
  { id: 'CUST_0432', trips: 198, avgRatingGiven: 4.90, ratingStd: 0.15, type: 'lenient', flagged: false },
  { id: 'CUST_0789', trips: 267, avgRatingGiven: 3.85, ratingStd: 0.61, type: 'normal', flagged: false },
  { id: 'CUST_0326', trips: 291, avgRatingGiven: 4.75, ratingStd: 0.42, type: 'normal', flagged: false },
  { id: 'CUST_0470', trips: 422, avgRatingGiven: 4.58, ratingStd: 0.34, type: 'normal', flagged: false },
]

// ── Rating Distribution Histogram ────────────────────────────
export const ratingDistribution = [
  { range: '1.0–1.5', count: 120 },
  { range: '1.5–2.0', count: 198 },
  { range: '2.0–2.5', count: 267 },
  { range: '2.5–3.0', count: 342 },
  { range: '3.0–3.5', count: 478 },
  { range: '3.5–4.0', count: 687 },
  { range: '4.0–4.5', count: 1124 },
  { range: '4.5–5.0', count: 2088 },
]

// ── Rater Type Breakdown ─────────────────────────────────────
export const raterTypes = [
  { name: 'Normal Rater', value: 620, color: '#10B981' },
  { name: 'Harsh Rater', value: 80, color: '#EF4444' },
  { name: 'Lenient Rater', value: 64, color: '#3B82F6' },
  { name: 'Inactive (<5 trips)', value: 36, color: '#9CA3AF' },
]

// ── Rating vs Delay Scatter ──────────────────────────────────
export const ratingVsDelay = (() => {
  const pts = []
  for (let i = 0; i < 180; i++) {
    const delay = Math.random() * 14
    const base = 5 - delay * 0.22
    const rating = Math.max(1, Math.min(5, base + (Math.random() - 0.5) * 1.8))
    pts.push({ delay: Math.round(delay * 10) / 10, rating: Math.round(rating * 10) / 10 })
  }
  return pts
})()

// ── Preprocessing Pipeline Stages ───────────────────────────
export const pipelineStages = [
  {
    id: 1, name: 'Duplicate Detection', icon: 'copy', status: 'completed', duration: '0.8s',
    description: 'Exact and near-duplicate removal using geospatial + temporal proximity',
    stats: [
      { label: 'Duplicates Found', value: '104' },
      { label: 'Exact Duplicates', value: '12' },
      { label: 'Near-Duplicates', value: '92' },
      { label: 'Rows After', value: '5,200' },
    ],
  },
  {
    id: 2, name: 'Missing Value Analysis', icon: 'search', status: 'completed', duration: '1.2s',
    description: 'Classify missingness as MCAR / MAR / MNAR using Little\'s test per feature',
    stats: [
      { label: 'Total Missing', value: '18,743' },
      { label: 'Features Affected', value: '34 / 46' },
      { label: 'Avg Missing %', value: '7.8%' },
      { label: 'MNAR Features', value: '4' },
    ],
  },
  {
    id: 3, name: 'Geospatial Imputation', icon: 'map-pin', status: 'completed', duration: '4.1s',
    description: 'Centroid-based + KNN spatial hybrid for missing lat/lng coordinates',
    stats: [
      { label: 'Coords Imputed', value: '1,736' },
      { label: 'Method', value: 'Centroid+KNN' },
      { label: 'Avg Error', value: '0.38 km' },
      { label: 'Validation Pass', value: '97.2%' },
    ],
  },
  {
    id: 4, name: 'Numerical Imputation', icon: 'hash', status: 'completed', duration: '8.3s',
    description: 'KNN, MICE, Random Forest — best method selected via cross-validation',
    stats: [
      { label: 'Values Imputed', value: '9,842' },
      { label: 'Best Method', value: 'MICE' },
      { label: 'Methods Compared', value: '5' },
      { label: 'Avg MAE', value: '0.24' },
    ],
  },
  {
    id: 5, name: 'Categorical Imputation', icon: 'tag', status: 'completed', duration: '5.7s',
    description: 'Mode baseline + Random Forest classifier for high-importance categorical features',
    stats: [
      { label: 'Values Imputed', value: '4,218' },
      { label: 'Best Method', value: 'RF Classifier' },
      { label: 'F1 Score', value: '0.87' },
      { label: 'Features', value: '8' },
    ],
  },
  {
    id: 6, name: 'Outlier Handling', icon: 'alert-triangle', status: 'completed', duration: '2.1s',
    description: 'IQR + Z-score + Isolation Forest + domain rules (speed > 200 km/h = invalid)',
    stats: [
      { label: 'Detected', value: '312' },
      { label: 'Removed', value: '52' },
      { label: 'Capped', value: '198' },
      { label: 'Flagged', value: '62' },
    ],
  },
  {
    id: 7, name: 'Reliability Validation', icon: 'check-circle', status: 'completed', duration: '3.4s',
    description: 'KS test, chi-square, mask-and-predict validation on 10% held-out known values',
    stats: [
      { label: 'KS Tests Passed', value: '38 / 40' },
      { label: 'Imputation MAE', value: '0.24' },
      { label: 'Quality Before', value: '73.2%' },
      { label: 'Quality After', value: '98.1%' },
    ],
  },
]

// ── Missing Value Feature Table ──────────────────────────────
export const missingValueFeatures = [
  { feature: 'review_sentiment_score', type: 'Numerical', pct: 25.0, pattern: 'MAR', action: 'ML Imputation', method: 'Random Forest', quality: 'Good' },
  { feature: 'customer_rating_given', type: 'Numerical', pct: 15.0, pattern: 'MNAR', action: 'ML Imputation', method: 'KNN', quality: 'Good' },
  { feature: 'delay_reason', type: 'Categorical', pct: 20.0, pattern: 'MNAR', action: 'RF Classifier', method: 'ML (Target)', quality: 'Model B' },
  { feature: 'tip_amount', type: 'Numerical', pct: 12.0, pattern: 'MAR', action: 'ML Imputation', method: 'MICE', quality: 'Excellent' },
  { feature: 'dropoff_latitude', type: 'Geospatial', pct: 10.0, pattern: 'MCAR', action: 'Centroid+KNN', method: 'Spatial', quality: 'Good' },
  { feature: 'dropoff_longitude', type: 'Geospatial', pct: 10.0, pattern: 'MCAR', action: 'Centroid+KNN', method: 'Spatial', quality: 'Good' },
  { feature: 'pickup_latitude', type: 'Geospatial', pct: 8.0, pattern: 'MCAR', action: 'Centroid+KNN', method: 'Spatial', quality: 'Good' },
  { feature: 'pickup_longitude', type: 'Geospatial', pct: 8.0, pattern: 'MCAR', action: 'Centroid+KNN', method: 'Spatial', quality: 'Good' },
  { feature: 'customer_historical_avg_rating', type: 'Numerical', pct: 8.0, pattern: 'MAR', action: 'Mean/Median', method: 'Mean', quality: 'Fair' },
  { feature: 'driver_avg_speed_kmh', type: 'Numerical', pct: 7.0, pattern: 'MCAR', action: 'KNN', method: 'KNN', quality: 'Good' },
  { feature: 'driver_online_hours_today', type: 'Numerical', pct: 6.0, pattern: 'MCAR', action: 'Median', method: 'Statistical', quality: 'Fair' },
  { feature: 'temperature_celsius', type: 'Numerical', pct: 6.0, pattern: 'MCAR', action: 'Mean per day', method: 'Statistical', quality: 'Good' },
  { feature: 'zone_id', type: 'Categorical', pct: 5.0, pattern: 'MAR', action: 'RF Classifier', method: 'ML', quality: 'Good' },
  { feature: 'driver_acceptance_rate', type: 'Numerical', pct: 5.0, pattern: 'MCAR', action: 'Mean per driver', method: 'Statistical', quality: 'Good' },
  { feature: 'trip_distance_km', type: 'Numerical', pct: 4.0, pattern: 'MAR', action: 'Haversine Calc', method: 'Derived', quality: 'Excellent' },
]

// ── Regression Model Comparison ──────────────────────────────
export const regressionModels = [
  { model: 'Linear Regression', rmse: 6.82, mae: 4.91, r2: 0.412, type: 'baseline' },
  { model: 'Decision Tree', rmse: 5.43, mae: 3.87, r2: 0.581, type: 'tree' },
  { model: 'Random Forest', rmse: 3.21, mae: 2.34, r2: 0.823, type: 'ensemble' },
  { model: 'Gradient Boosting', rmse: 2.98, mae: 2.11, r2: 0.851, type: 'boosting' },
  { model: 'XGBoost', rmse: 2.78, mae: 1.98, r2: 0.871, type: 'boosting' },
  { model: 'LightGBM', rmse: 2.65, mae: 1.87, r2: 0.884, type: 'boosting' },
  { model: 'CatBoost', rmse: 2.71, mae: 1.92, r2: 0.878, type: 'boosting' },
  { model: 'Stacking Ensemble', rmse: 2.41, mae: 1.72, r2: 0.901, type: 'stacking' },
]

// ── Classifier Comparison ────────────────────────────────────
export const classifierModels = [
  { model: 'Logistic Regression', accuracy: 0.712, f1: 0.694, precision: 0.701, recall: 0.688, auc: 0.831 },
  { model: 'Decision Tree', accuracy: 0.768, f1: 0.751, precision: 0.762, recall: 0.741, auc: 0.857 },
  { model: 'Random Forest', accuracy: 0.871, f1: 0.864, precision: 0.878, recall: 0.851, auc: 0.934 },
  { model: 'XGBoost', accuracy: 0.894, f1: 0.889, precision: 0.901, recall: 0.878, auc: 0.951 },
  { model: 'LightGBM', accuracy: 0.902, f1: 0.897, precision: 0.908, recall: 0.887, auc: 0.958 },
  { model: 'SVM', accuracy: 0.831, f1: 0.819, precision: 0.836, recall: 0.803, auc: 0.912 },
]

// ── Feature Importance ───────────────────────────────────────
export const featureImportance = [
  { feature: 'rolling_avg_delay', importance: 18.2 },
  { feature: 'traffic_level', importance: 15.4 },
  { feature: 'driver_online_hours_today', importance: 12.7 },
  { feature: 'hour_of_day', importance: 11.8 },
  { feature: 'weather_condition', importance: 9.4 },
  { feature: 'trip_distance_km', importance: 8.2 },
  { feature: 'driver_experience_months', importance: 7.1 },
  { feature: 'gps_failure', importance: 6.4 },
  { feature: 'surge_multiplier', importance: 5.2 },
  { feature: 'is_peak_hour', importance: 4.8 },
  { feature: 'driver_trips_today', importance: 4.4 },
  { feature: 'app_crash', importance: 3.8 },
].reverse()

// ── Confusion Matrix ─────────────────────────────────────────
export const confusionMatrix = {
  classes: ['Traffic', 'Lethargy', 'Technical', 'Weather', 'Other'],
  matrix: [
    [378, 12, 8, 15, 7],
    [9, 241, 5, 3, 6],
    [6, 4, 189, 2, 4],
    [11, 3, 2, 94, 8],
    [8, 7, 5, 6, 47],
  ],
}

// ── Actual vs Predicted Scatter ──────────────────────────────
export const actualVsPredicted = (() => {
  const pts = []
  for (let i = 0; i < 200; i++) {
    const actual = Math.random() * 15
    const noise = (Math.random() - 0.5) * 2.4
    const predicted = Math.max(0, actual + noise)
    pts.push({ actual: Math.round(actual * 10) / 10, predicted: Math.round(predicted * 10) / 10 })
  }
  return pts
})()

// ── Customer Anomaly Clusters ────────────────────────────────
export const customerClusters = [
  { cluster: 'Normal Raters', size: 620, avgRating: 4.12, std: 0.54, anomalyScore: 0.08, color: '#10B981' },
  { cluster: 'Harsh Raters', size: 80, avgRating: 1.92, std: 0.82, anomalyScore: 0.91, color: '#EF4444' },
  { cluster: 'Lenient Raters', size: 64, avgRating: 4.88, std: 0.14, anomalyScore: 0.72, color: '#3B82F6' },
  { cluster: 'Occasional Users', size: 36, avgRating: 3.67, std: 0.91, anomalyScore: 0.22, color: '#9CA3AF' },
]

// ── Data Explorer: 60 Sample Rows ────────────────────────────
const CITIES = ['Auckland', 'Wellington', 'Christchurch', 'Hamilton', 'Tauranga']
const VEHICLES = ['UberX', 'UberXL', 'UberBlack', 'UberPool']
const WEATHERS = ['clear', 'rain', 'fog', 'snow', 'storm']
const TRAFFICS = ['low', 'medium', 'high', 'severe']
const REASONS = ['traffic', 'driver_lethargy', 'technical_issue', 'weather', 'other', '']
const CATS = ['none', 'low', 'medium', 'high', 'severe']
const PAYMENTS = ['card', 'cash', 'wallet']

function seeded(seed) { let s = seed; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280 } }

export const explorerRows = (() => {
  const rng = seeded(42)
  return Array.from({ length: 60 }, (_, i) => {
    const delay = rng() < 0.45 ? Math.round(rng() * 13 * 10) / 10 : 0
    const cat = delay === 0 ? 'none' : delay <= 3 ? 'low' : delay <= 7 ? 'medium' : delay <= 12 ? 'high' : 'severe'
    const reason = delay > 0 ? REASONS[Math.floor(rng() * 5)] : ''
    const rating = rng() < 0.85 ? Math.round((1 + rng() * 4) * 10) / 10 : null
    return {
      trip_id: `TRIP_${String(i + 1).padStart(6, '0')}`,
      driver_id: `DRV_${String(Math.floor(rng() * 120) + 1).padStart(4, '0')}`,
      customer_id: `CUST_${String(Math.floor(rng() * 800) + 1).padStart(4, '0')}`,
      city: CITIES[Math.floor(rng() * 5)],
      vehicle_type: VEHICLES[Math.floor(rng() * 4)],
      delay_minutes: delay,
      delay_category: cat,
      delay_reason: reason,
      traffic_level: TRAFFICS[Math.floor(rng() * 4)],
      weather_condition: WEATHERS[Math.floor(rng() * 5)],
      customer_rating_given: rating,
      fare_amount: Math.round((5 + rng() * 45) * 100) / 100,
      payment_type: PAYMENTS[Math.floor(rng() * 3)],
      gps_failure: rng() < 0.04,
      app_crash: rng() < 0.03,
    }
  })
})()
