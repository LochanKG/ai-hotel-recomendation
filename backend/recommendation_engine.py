import json
from typing import Dict, List, Any, Optional

# Complete Database of All-Over Karnataka Premier Destinations
KARNATAKA_HOTEL_DATABASE = [
    {
        "hotel_name": "The Leela Palace Bengaluru",
        "state": "Karnataka, India 🟡🔴",
        "location": "Bengaluru (HAL Airport Road)",
        "coordinates": {"latitude": 12.9606, "longitude": 77.6484},
        "google_maps_url": "https://www.google.com/maps/search/?api=1&query=12.9606,77.6484",
        "room_features": ["Royal Garden Balcony", "Central AC", "Free Wi-Fi", "Teak Interiors"],
        "pricing": {"ac_rooms": "₹16,500/night", "non_ac_rooms": "₹11,000/night"},
        "pricing_numeric": {"ac_rooms": 16500, "non_ac_rooms": 11000},
        "nearby_attractions": [
            {"name": "Indiranagar Hub", "category": "shopping", "distance": "2.1 km"},
            {"name": "Cubbon Park", "category": "attractions", "distance": "5.8 km"}
        ]
    },
    {
        "hotel_name": "The Gateway Hotel Mangalore (Taj)",
        "state": "Karnataka, India 🟡🔴",
        "location": "Mangaluru (Old Port Road, Coastal Karnataka)",
        "coordinates": {"latitude": 12.8615, "longitude": 74.8340},
        "google_maps_url": "https://www.google.com/maps/search/?api=1&query=12.8615,74.8340",
        "room_features": ["River & Sea View Balcony", "Central AC", "Fresh Seafood"],
        "pricing": {"ac_rooms": "₹8,200/night", "non_ac_rooms": "₹5,400/night"},
        "pricing_numeric": {"ac_rooms": 8200, "non_ac_rooms": 5400},
        "nearby_attractions": [
            {"name": "Panambur Beach", "category": "beach", "distance": "9.5 km"},
            {"name": "Tannirbhavi Beach", "category": "beach", "distance": "4.2 km"}
        ]
    },
    {
        "hotel_name": "Taj Madikeri Resort & Spa, Coorg",
        "state": "Karnataka, India 🟡🔴",
        "location": "Madikeri (Coorg / Kodagu)",
        "coordinates": {"latitude": 12.4244, "longitude": 75.7382},
        "google_maps_url": "https://www.google.com/maps/search/?api=1&query=12.4244,75.7382",
        "room_features": ["Rainforest View", "Fireplace AC", "Private Pool"],
        "pricing": {"ac_rooms": "₹21,000/night", "non_ac_rooms": "₹13,500/night"},
        "pricing_numeric": {"ac_rooms": 21000, "non_ac_rooms": 13500},
        "nearby_attractions": [
            {"name": "Raja's Seat Viewpoint", "category": "attractions", "distance": "3.5 km"},
            {"name": "Abbey Waterfalls", "category": "attractions", "distance": "7.2 km"}
        ]
    },
    {
        "hotel_name": "Dandeli Jungle & River Resort",
        "state": "Karnataka, India 🟡🔴",
        "location": "Uttara Kannada (Dandeli / Western Ghats)",
        "coordinates": {"latitude": 15.2429, "longitude": 74.6247},
        "google_maps_url": "https://www.google.com/maps/search/?api=1&query=15.2429,74.6247",
        "room_features": ["Kali River View", "Jungle Breeze AC", "River Rafting Included"],
        "pricing": {"ac_rooms": "₹9,200/night", "non_ac_rooms": "₹5,800/night"},
        "pricing_numeric": {"ac_rooms": 9200, "non_ac_rooms": 5800},
        "nearby_attractions": [
            {"name": "Kali River White Water Rafting", "category": "transit", "distance": "0.5 km"},
            {"name": "Anshi Tiger Sanctuary", "category": "attractions", "distance": "12.0 km"}
        ]
    },
    {
        "hotel_name": "The Ocean Pearl Udupi",
        "state": "Karnataka, India 🟡🔴",
        "location": "Udupi (Malpe Coast / Kalsanka)",
        "coordinates": {"latitude": 13.3409, "longitude": 74.7421},
        "google_maps_url": "https://www.google.com/maps/search/?api=1&query=13.3409,74.7421",
        "room_features": ["Temple & Sea View", "Central AC", "Udupi Vegetarian Dining"],
        "pricing": {"ac_rooms": "₹7,800/night", "non_ac_rooms": "₹4,900/night"},
        "pricing_numeric": {"ac_rooms": 7800, "non_ac_rooms": 4900},
        "nearby_attractions": [
            {"name": "Malpe Beach & St. Mary's Island Ferry", "category": "beach", "distance": "6.5 km"},
            {"name": "Udupi Sri Krishna Temple", "category": "attractions", "distance": "1.2 km"}
        ]
    }
]

def get_hotel_recommendation(
    user_preferences: Dict[str, Any],
    use_openai: bool = False,
    api_key: Optional[str] = None
) -> str:
    """
    Accepts user preferences and returns structured JSON output for All-Over Karnataka
    destinations with Google Maps API coordinates and URLs.
    """
    budget = user_preferences.get("budget", 20000)
    ac_required = user_preferences.get("require_ac", True)
    preferred_nearby = [p.lower() for p in user_preferences.get("preferred_nearby_places", [])]
    preferred_location = user_preferences.get("location", "").lower()

    best_hotel = None
    best_score = -1.0

    for hotel in KARNATAKA_HOTEL_DATABASE:
        score = 0.0
        
        if preferred_location and (preferred_location in hotel["location"].lower() or preferred_location in hotel["hotel_name"].lower()):
            score += 35.0

        target_price = hotel["pricing_numeric"]["ac_rooms"] if ac_required else hotel["pricing_numeric"]["non_ac_rooms"]
        if target_price <= budget:
            score += 40.0 - (budget - target_price) * 0.001
        else:
            score -= (target_price - budget) * 0.002

        hotel_categories = [att["category"].lower() for att in hotel["nearby_attractions"]]
        for pref in preferred_nearby:
            if pref in hotel_categories:
                score += 15.0

        if score > best_score:
            best_score = score
            best_hotel = hotel

    if not best_hotel:
        best_hotel = KARNATAKA_HOTEL_DATABASE[0]

    formatted_response = {
        "hotel_name": best_hotel["hotel_name"],
        "state": best_hotel["state"],
        "location": best_hotel["location"],
        "coordinates": best_hotel["coordinates"],
        "google_maps_url": best_hotel["google_maps_url"],
        "room_features": best_hotel["room_features"],
        "pricing": best_hotel["pricing"],
        "nearby_attractions": [
            f"{att['name']} ({att['distance']})" for att in best_hotel["nearby_attractions"]
        ],
        "recommendation_metadata": {
            "score": round(best_score, 2),
            "match_reason": f"Top Karnataka recommendation for location '{best_hotel['location']}' matching budget ₹{budget}."
        }
    }

    return json.dumps(formatted_response, indent=2)

if __name__ == "__main__":
    sample_user_prefs = {
        "budget": 15000,
        "location": "Madikeri",
        "require_ac": True,
        "preferred_nearby_places": ["attractions", "cafe"]
    }

    print("--- All-Over Karnataka AI Hotel Recommendation Backend Execution ---")
    recommendation_json = get_hotel_recommendation(sample_user_prefs)
    print(recommendation_json)
