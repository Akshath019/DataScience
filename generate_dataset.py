"""
Synthetic Dataset Generator for Uber Arrival Delay Prediction Project.
Generates 5000+ ride records with intentional data quality issues
(missing values, outliers, duplicates) for preprocessing demonstration.

Reference: Kaggle Driver App Analytics (NZ, City 1679) and Driver Payment datasets.
"""

import csv
import random
import math
from datetime import datetime, timedelta

random.seed(42)

# --- Configuration ---
NUM_RECORDS = 5200
NUM_DRIVERS = 120
NUM_CUSTOMERS = 800

# Cities with approximate lat/lng centers (inspired by real Uber cities)
CITIES = {
    "Auckland": (-36.8485, 174.7633),
    "Wellington": (-41.2865, 174.7762),
    "Christchurch": (-43.5321, 172.6362),
    "Hamilton": (-37.7870, 175.2793),
    "Tauranga": (-37.6878, 176.1651),  # matches Kaggle data region
}

ZONES_PER_CITY = 15
VEHICLE_TYPES = ["UberX", "UberXL", "UberBlack", "UberPool"]
WEATHER_CONDITIONS = ["clear", "rain", "fog", "snow", "storm"]
TRAFFIC_LEVELS = ["low", "medium", "high", "severe"]
DELAY_REASONS = ["traffic", "driver_lethargy", "technical_issue", "weather", "other"]
PAYMENT_TYPES = ["card", "cash", "wallet"]
DEVICE_OS = ["ios", "android"]
APP_VERSIONS = ["4.352.10002", "4.353.10002", "4.354.10003", "4.355.10001", "5.0.10001"]
ANALYTICS_EVENTS = ["custom", "lifecycle", "impression", "tap"]

# --- Helper Functions ---

def random_coord_near(center_lat, center_lng, radius_km=15):
    """Generate a random coordinate within radius_km of center."""
    r = radius_km / 111.0  # rough degrees
    dlat = random.uniform(-r, r)
    dlng = random.uniform(-r, r)
    return round(center_lat + dlat, 5), round(center_lng + dlng, 5)

def haversine(lat1, lon1, lat2, lon2):
    """Calculate distance in km between two coordinates."""
    R = 6371
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat/2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon/2)**2
    return R * 2 * math.asin(math.sqrt(a))

def maybe_null(value, pct):
    """Return None with pct probability, otherwise return value."""
    return None if random.random() < pct else value

# --- Generate Driver Profiles ---
drivers = {}
for i in range(1, NUM_DRIVERS + 1):
    did = f"DRV_{i:04d}"
    city = random.choice(list(CITIES.keys()))
    # Some drivers are "lethargic" - they have consistent delay patterns
    is_lethargic = random.random() < 0.15
    drivers[did] = {
        "city": city,
        "experience_months": random.randint(1, 72),
        "total_trips": random.randint(50, 15000),
        "acceptance_rate": round(random.uniform(0.60, 0.99), 2),
        "cancellation_rate": round(random.uniform(0.01, 0.15), 2),
        "rating": round(random.uniform(3.5, 5.0), 2),
        "device_os": random.choice(DEVICE_OS),
        "app_version": random.choice(APP_VERSIONS),
        "is_lethargic": is_lethargic,
        "avg_speed": round(random.uniform(20, 55), 1),
    }

# --- Generate Customer Profiles ---
customers = {}
for i in range(1, NUM_CUSTOMERS + 1):
    cid = f"CUST_{i:04d}"
    # Some customers are "harsh raters"
    is_harsh = random.random() < 0.10
    is_lenient = random.random() < 0.08 if not is_harsh else False
    customers[cid] = {
        "total_trips": random.randint(1, 500),
        "avg_rating": round(random.uniform(1.5, 3.5) if is_harsh else (random.uniform(4.5, 5.0) if is_lenient else random.uniform(3.5, 5.0)), 2),
        "is_harsh": is_harsh,
        "is_lenient": is_lenient,
    }

# --- Generate Ride Records ---
rows = []
start_date = datetime(2022, 1, 1)
end_date = datetime(2022, 12, 31)
date_range_seconds = int((end_date - start_date).total_seconds())

for i in range(1, NUM_RECORDS + 1):
    trip_id = f"TRIP_{i:06d}"
    driver_id = random.choice(list(drivers.keys()))
    customer_id = random.choice(list(customers.keys()))
    drv = drivers[driver_id]
    cust = customers[customer_id]

    city = drv["city"]
    center_lat, center_lng = CITIES[city]
    zone_id = f"{city[:3].upper()}_{random.randint(1, ZONES_PER_CITY):02d}"

    # Timestamps
    request_time = start_date + timedelta(seconds=random.randint(0, date_range_seconds))
    hour = request_time.hour
    is_peak = hour in [7, 8, 9, 17, 18, 19]
    is_weekend = request_time.weekday() >= 5

    # Weather (seasonal bias)
    month = request_time.month
    if month in [6, 7, 8]:  # NZ winter
        weather_weights = [0.3, 0.35, 0.15, 0.1, 0.1]
    elif month in [12, 1, 2]:  # NZ summer
        weather_weights = [0.7, 0.15, 0.05, 0.0, 0.1]
    else:
        weather_weights = [0.5, 0.25, 0.1, 0.05, 0.1]
    weather = random.choices(WEATHER_CONDITIONS, weights=weather_weights, k=1)[0]

    # Traffic
    if is_peak:
        traffic_weights = [0.1, 0.25, 0.4, 0.25]
    elif is_weekend:
        traffic_weights = [0.4, 0.35, 0.2, 0.05]
    else:
        traffic_weights = [0.3, 0.35, 0.25, 0.1]
    traffic = random.choices(TRAFFIC_LEVELS, weights=traffic_weights, k=1)[0]

    # Surge
    surge = 1.0
    if is_peak:
        surge = round(random.uniform(1.0, 2.5), 1)
    elif weather in ["storm", "snow"]:
        surge = round(random.uniform(1.2, 3.0), 1)

    # Coordinates
    pickup_lat, pickup_lng = random_coord_near(center_lat, center_lng, 12)
    dropoff_lat, dropoff_lng = random_coord_near(center_lat, center_lng, 15)
    trip_distance = round(haversine(pickup_lat, pickup_lng, dropoff_lat, dropoff_lng), 2)

    # ETA and delay
    base_eta = random.uniform(3, 15)
    traffic_factor = {"low": 1.0, "medium": 1.3, "high": 1.7, "severe": 2.5}[traffic]
    weather_factor = {"clear": 1.0, "rain": 1.2, "fog": 1.3, "snow": 1.5, "storm": 1.8}[weather]

    estimated_arrival = round(base_eta * traffic_factor * weather_factor, 1)

    # Delay determination
    delay = 0
    delay_reason = "none"

    # Technical issues
    gps_failure = random.random() < 0.04
    app_crash = random.random() < 0.03
    network_issue = random.random() < 0.05

    if app_crash or gps_failure or network_issue:
        delay = round(random.uniform(3, 20), 1)
        delay_reason = "technical_issue"
    elif drv["is_lethargic"] and random.random() < 0.6:
        delay = round(random.uniform(2, 15), 1)
        delay_reason = "driver_lethargy"
    elif traffic in ["high", "severe"] and random.random() < 0.5:
        delay = round(random.uniform(1, 12), 1)
        delay_reason = "traffic"
    elif weather in ["storm", "snow", "fog"] and random.random() < 0.3:
        delay = round(random.uniform(1, 8), 1)
        delay_reason = "weather"
    elif random.random() < 0.1:
        delay = round(random.uniform(0.5, 5), 1)
        delay_reason = "other"

    actual_arrival = round(estimated_arrival + delay, 1)

    # Delay category
    if delay <= 0:
        delay_cat = "none"
    elif delay <= 3:
        delay_cat = "low"
    elif delay <= 7:
        delay_cat = "medium"
    elif delay <= 12:
        delay_cat = "high"
    else:
        delay_cat = "severe"

    # Driver metrics for this trip
    driver_speed = round(drv["avg_speed"] + random.uniform(-10, 10), 1)
    driver_speed = max(0, driver_speed)
    online_hours = round(random.uniform(0.5, 12), 1)
    trips_today = random.randint(0, 25)

    # Customer rating
    if cust["is_harsh"]:
        rating_given = round(random.uniform(1.0, 3.5), 1)
    elif cust["is_lenient"]:
        rating_given = round(random.uniform(4.0, 5.0), 1)
    else:
        if delay > 5:
            rating_given = round(random.uniform(1.0, 3.5), 1)
        elif delay > 0:
            rating_given = round(random.uniform(2.5, 4.5), 1)
        else:
            rating_given = round(random.uniform(3.5, 5.0), 1)

    # Review sentiment (-1 to 1)
    sentiment = round(rating_given / 5.0 * 2 - 1 + random.uniform(-0.3, 0.3), 2)
    sentiment = max(-1.0, min(1.0, sentiment))

    # Fare
    base_fare = 3.0
    per_km = 1.5
    fare = round(base_fare + per_km * trip_distance * surge, 2)
    tip = round(random.uniform(0, fare * 0.25), 2) if random.random() < 0.6 else 0.0

    vehicle_type = random.choice(VEHICLE_TYPES)
    payment_type = random.choice(PAYMENT_TYPES)
    temperature = round(random.uniform(0, 30) if month in [6, 7, 8] else random.uniform(10, 35), 1)
    speed_gps = round(driver_speed + random.uniform(-5, 5), 1)
    speed_gps = max(0, speed_gps)

    pickup_ts = request_time + timedelta(minutes=actual_arrival)
    dropoff_ts = pickup_ts + timedelta(minutes=trip_distance / (driver_speed / 60 + 0.01))

    # --- Apply intentional missing values ---
    row = {
        "trip_id": trip_id,
        "driver_id": driver_id,
        "customer_id": customer_id,
        "request_timestamp": request_time.strftime("%Y-%m-%d %H:%M:%S"),
        "pickup_timestamp": maybe_null(pickup_ts.strftime("%Y-%m-%d %H:%M:%S"), 0.02),
        "dropoff_timestamp": maybe_null(dropoff_ts.strftime("%Y-%m-%d %H:%M:%S"), 0.03),
        "estimated_arrival_min": maybe_null(estimated_arrival, 0.01),
        "actual_arrival_min": actual_arrival,
        "delay_minutes": round(delay, 1),
        "delay_category": delay_cat,
        "pickup_latitude": maybe_null(pickup_lat, 0.08),
        "pickup_longitude": maybe_null(pickup_lng, 0.08),
        "dropoff_latitude": maybe_null(dropoff_lat, 0.10),
        "dropoff_longitude": maybe_null(dropoff_lng, 0.10),
        "city": maybe_null(city, 0.02),
        "zone_id": maybe_null(zone_id, 0.05),
        "trip_distance_km": maybe_null(trip_distance, 0.04),
        "vehicle_type": maybe_null(vehicle_type, 0.01),
        "driver_rating": maybe_null(drv["rating"], 0.03),
        "driver_experience_months": maybe_null(drv["experience_months"], 0.02),
        "driver_total_trips": maybe_null(drv["total_trips"], 0.02),
        "driver_acceptance_rate": maybe_null(drv["acceptance_rate"], 0.05),
        "driver_cancellation_rate": maybe_null(drv["cancellation_rate"], 0.05),
        "driver_avg_speed_kmh": maybe_null(driver_speed, 0.07),
        "driver_online_hours_today": maybe_null(online_hours, 0.06),
        "driver_trips_today": maybe_null(trips_today, 0.04),
        "customer_rating_given": maybe_null(rating_given, 0.15),
        "customer_historical_avg_rating": maybe_null(cust["avg_rating"], 0.08),
        "customer_total_trips": maybe_null(cust["total_trips"], 0.03),
        "review_sentiment_score": maybe_null(sentiment, 0.25),
        "traffic_level": maybe_null(traffic, 0.03),
        "surge_multiplier": maybe_null(surge, 0.02),
        "weather_condition": maybe_null(weather, 0.04),
        "temperature_celsius": maybe_null(temperature, 0.06),
        "is_peak_hour": is_peak,
        "is_weekend": is_weekend,
        "app_version": maybe_null(drv["app_version"], 0.01),
        "device_os": maybe_null(drv["device_os"], 0.01),
        "gps_failure": gps_failure,
        "app_crash": app_crash,
        "network_issue": network_issue,
        "delay_reason": maybe_null(delay_reason if delay_reason != "none" else "", 0.20) if delay > 0 else "",
        "speed_gps": maybe_null(speed_gps, 0.05),
        "fare_amount": maybe_null(fare, 0.02),
        "tip_amount": maybe_null(tip, 0.12),
        "payment_type": maybe_null(payment_type, 0.01),
    }
    rows.append(row)

# --- Add intentional duplicates (about 2%) ---
num_duplicates = int(NUM_RECORDS * 0.02)
for _ in range(num_duplicates):
    dup = dict(random.choice(rows[:NUM_RECORDS]))
    # Near-duplicate: slightly different timestamp
    orig_time = datetime.strptime(dup["request_timestamp"], "%Y-%m-%d %H:%M:%S")
    dup["request_timestamp"] = (orig_time + timedelta(seconds=random.randint(0, 3))).strftime("%Y-%m-%d %H:%M:%S")
    dup["trip_id"] = f"TRIP_{NUM_RECORDS + _ + 1:06d}"  # different ID but same data
    rows.append(dup)

# --- Add intentional outliers (about 1%) ---
num_outliers = int(NUM_RECORDS * 0.01)
for _ in range(num_outliers):
    idx = random.randint(0, len(rows) - 1)
    outlier_type = random.choice(["speed", "fare", "delay", "distance"])
    if outlier_type == "speed":
        rows[idx]["driver_avg_speed_kmh"] = round(random.uniform(150, 300), 1)
        rows[idx]["speed_gps"] = round(random.uniform(150, 300), 1)
    elif outlier_type == "fare":
        rows[idx]["fare_amount"] = round(random.uniform(500, 2000), 2)
    elif outlier_type == "delay":
        rows[idx]["delay_minutes"] = round(random.uniform(60, 180), 1)
        rows[idx]["delay_category"] = "severe"
    elif outlier_type == "distance":
        rows[idx]["trip_distance_km"] = round(random.uniform(100, 500), 2)

# Shuffle
random.shuffle(rows)

# --- Write CSV ---
fieldnames = list(rows[0].keys())
output_path = "D:/Projects/Dataa/datasets/synthetic/uber_rides_dataset.csv"

# Ensure directory exists
import os
os.makedirs(os.path.dirname(output_path), exist_ok=True)

with open(output_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=fieldnames)
    writer.writeheader()
    for row in rows:
        # Convert None to empty string for CSV
        clean_row = {k: ("" if v is None else v) for k, v in row.items()}
        writer.writerow(clean_row)

print(f"Dataset generated: {len(rows)} records written to {output_path}")
print(f"  - Base records: {NUM_RECORDS}")
print(f"  - Duplicates added: {num_duplicates}")
print(f"  - Outliers injected: {num_outliers}")
print(f"  - Drivers: {NUM_DRIVERS}, Customers: {NUM_CUSTOMERS}")
print(f"  - Cities: {list(CITIES.keys())}")
print(f"  - Features: {len(fieldnames)}")
