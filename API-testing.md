Part 1: API Mapping 
Page 1: Home Dashboard
What it shows:
Today’s workout recommendation
Weather-based workout suggestion (indoor/outdoor)
Nutrition insights (calories/macros)
Daily motivational quote
APIs Used:
ExerciseDB API (API Ninjas)
What it does: Returns exercises filtered by muscle group, difficulty, or type
Data used:
Exercise name
Muscle group
Difficulty
Instructions
OpenWeatherMap API
What it does: Provides real-time weather data for a location
Data used:
Temperature
Weather condition (rain, clear, etc.)
Humidity
Purpose in app: Decide whether user should work out indoors or outdoors
Edamam Nutrition API
What it does: Analyzes food input and returns nutritional breakdown
Data used:
Calories
Protein, carbs, fat
Meal recommendations
ZenQuotes API
What it does: Returns motivational quotes
Data used:
Quote text
Author

Page 2: Nutrition Page
What it shows:
Food search + nutrition breakdown
Daily calorie tracking
API Used:
Edamam Nutrition API
Input: food item (e.g., “chicken rice bowl”)
Output:
Calories
Macronutrients
Ingredient breakdown
example get; 
https://api.edamam.com/api/nutrition-data?app_id=799c9681&app_key=d80dc4ceb6a94fce0a9a9207be521058&nutrition-type=cooking&ingr=1%20cup%20rice


example output: 
{
	"uri": "http://www.edamam.com/ontologies/edamam.owl#recipe_ee4bbe6aa21f4625ab133c24a543d8d3",
	"dietLabels": [],
	"healthLabels": [],
	"cautions": [],
	"ingredients": [
		{
			"text": "1 cup rice",
			"parsed": [
				{
					"quantity": 1.0,
					"measure": "cup",
					"foodMatch": "rice",
					"food": "rice",
					"foodId": "food_bpumdjzb5rtqaeabb0kbgbcgr4t9",
					"weight": 195.0,
					"retainedWeight": 195.0,
					"nutrients": {
						"ENERC_KCAL": {
							"label": "Energy",
							"quantity": 702.0,
							"unit": "kcal"
						},
						"FAT": {
							"label": "Fat",
							"quantity": 1.131,
							"unit": "g"
						},
						"FASAT": {
							"label": "Saturated",
							"quantity": 0.3081,
							"unit": "g"
						},
						"FATRN": {
							"label": "Trans",
							"quantity": 0.0,
							"unit": "g"
						},
						"FAMS": {
							"label": "Monounsaturated",
							"quantity": 0.35295,
							"unit": "g"
						},
						"FAPU": {
							"label": "Polyunsaturated",
							"quantity": 0.30224999999999996,
							"unit": "g"
						},
						"CHOCDF": {
							"label": "Carbs",
							"quantity": 154.63500000000002,
							"unit": "g"
						},
						"CHOCDF.net": {
							"label": "Carbohydrates (net)",
							"quantity": 154.63500000000002,
							"unit": "g"
						},
						"FIBTG": {
							"label": "Fiber",
							"quantity": 0.0,
							"unit": "g"
						},
						"SUGAR": {
							"label": "Sugars",
							"quantity": 0.0,
							"unit": "g"
						},
						"SUGAR.added": {
							"label": "Sugars, added",
							"quantity": 0.0,
							"unit": "g"
						},
						"PROCNT": {
							"label": "Protein",
							"quantity": 12.889500000000002,
							"unit": "g"
						},
						"CHOLE": {
							"label": "Cholesterol",
							"quantity": 0.0,
							"unit": "mg"
						},
						"NA": {
							"label": "Sodium",
							"quantity": 1.95,
							"unit": "mg"
						},
						"CA": {
							"label": "Calcium",
							"quantity": 17.55,
							"unit": "mg"
						},
						"MG": {
							"label": "Magnesium",
							"quantity": 68.25,
							"unit": "mg"
						},
						"K": {
							"label": "Potassium",
							"quantity": 167.7,
							"unit": "mg"
						},
						"FE": {
							"label": "Iron",
							"quantity": 1.56,
							"unit": "mg"
						},
						"ZN": {
							"label": "Zinc",
							"quantity": 2.262,
							"unit": "mg"
						},
						"P": {
							"label": "Phosphorus",
							"quantity": 210.60000000000002,
							"unit": "mg"
						},
						"VITA_RAE": {
							"label": "Vitamin A",
							"quantity": 0.0,
							"unit": "µg"
						},
						"VITC": {
							"label": "Vitamin C",
							"quantity": 0.0,
							"unit": "mg"
						},
						"THIA": {
							"label": "Thiamin (B1)",
							"quantity": 0.1365,
							"unit": "mg"
						},
						"RIBF": {
							"label": "Riboflavin (B2)",
							"quantity": 0.0936,
							"unit": "mg"
						},
						"NIA": {
							"label": "Niacin (B3)",
							"quantity": 3.12,
							"unit": "mg"
						},
						"VITB6A": {
							"label": "Vitamin B6",
							"quantity": 0.28275,
							"unit": "mg"
						},
						"FOLDFE": {
							"label": "Folate equivalent (total)",
							"quantity": 17.55,
							"unit": "µg"
						},
						"FOLFD": {
							"label": "Folate (food)",
							"quantity": 17.55,
							"unit": "µg"
						},
						"FOLAC": {
							"label": "Folic acid",
							"quantity": 0.0,
							"unit": "µg"
						},
						"VITB12": {
							"label": "Vitamin B12",
							"quantity": 0.0,
							"unit": "µg"
						},
						"VITD": {
							"label": "Vitamin D",
							"quantity": 0.0,
							"unit": "µg"
						},
						"TOCPHA": {
							"label": "Vitamin E",
							"quantity": 0.0,
							"unit": "mg"
						},
						"VITK1": {
							"label": "Vitamin K",
							"quantity": 0.0,
							"unit": "µg"
						},
						"Sugar.alcohol": {
							"label": "Sugar alcohol",
							"quantity": 0.0,
							"unit": "g"
						},
						"WATER": {
							"label": "Water",
							"quantity": 25.155,
							"unit": "g"
						}
					},
					"measureURI": "http://www.edamam.com/ontologies/edamam.owl#Measure_cup",
					"status": "OK"
				}
			]
		}
	]
}

Page 3: Fitness Page
What it shows:
Exercise recommendations based on:
Muscle group
Difficulty level
API Used:
ExerciseDB API (API Ninjas)
Input: muscle = "chest", difficulty = "beginner"
Output:
Exercise name
Instructions
Equipment

example get: 
https://api.api-ninjas.com/v1/exercises?muscle=chest
example output: 
[
	{
		"name": "Dumbbell Bench Press",
		"type": "strength",
		"muscle": "chest",
		"difficulty": "intermediate",
		"instructions": "Lie down on a flat bench with a dumbbell in each hand resting on top of your thighs. The palms of your hands will be facing each other. Then, using your thighs to help raise the dumbbells up, lift the dumbbells one at a time so that you can hold them in front of you at shoulder width. Once at shoulder width, rotate your wrists forward so that the palms of your hands are facing away from you. The dumbbells should be just to the sides of your chest, with your upper arm and forearm creating a 90 degree angle. Be sure to maintain full control of the dumbbells at all times. This will be your starting position. Then, as you breathe out, use your chest to push the dumbbells up. Lock your arms at the top of the lift and squeeze your chest, hold for a second and then begin coming down slowly. Tip: Ideally, lowering the weight should take about twice as long as raising it. Repeat the movement for the prescribed amount of repetitions of your training program.  Caution: When you are done, do not drop the dumbbells next to you as this is dangerous to your rotator cuff in your shoulders and others working out around you. Just lift your legs from the floor bending at the knees, twist your wrists so that the palms of your hands are facing each other and place the dumbbells on top of your thighs. When both dumbbells are touching your thighs simultaneously push your upper torso up (while pressing the dumbbells on your thighs) and also perform a slight kick forward with your legs (keeping the dumbbells on top of the thighs). By doing this combined movement, momentum will help you get back to a sitting position with both dumbbells still on top of your thighs. At this moment you can place the dumbbells on the floor. Variations: Another variation of this exercise is to perform it with the palms of the hands facing each other. Also, you can perform the exercise with the palms facing each other and then twisting the wrist as you lift the dumbbells so that at the top of the movement the palms are facing away from the body. I personally do not use this variation very often as it seems to be hard on my shoulders.",
		"equipments": [
			"dumbbells",
			"flat bench"
		],
		"safety_info": "Maintain full control of the weights and lower them slower than you raise them. Do not drop the dumbbells—use the thigh-assisted method to return to a seated position to protect your shoulders and people nearby. Use caution with twisting-grip variations, as they can stress the shoulders."
	},
	{
		"name": "Close-grip bench press",
		"type": "strength",
		"muscle": "chest",
		"difficulty": "intermediate",
		"instructions": "Lie back on a flat bench. Using a close grip (around shoulder width), lift the bar from the rack and hold it straight over you with your arms locked. This will be your starting position. As you breathe in, come down slowly until you feel the bar on your middle chest. Tip: Make sure that - as opposed to a regular bench press - you keep the elbows close to the torso at all times in order to maximize triceps involvement. After a second pause, bring the bar back to the starting position as you breathe out and push the bar using your triceps muscles. Lock your arms in the contracted position, hold for a second and then start coming down slowly again. Tip: It should take at least twice as long to go down than to come up. Repeat the movement for the prescribed amount of repetitions. When you are done, place the bar back in the rack.  Caution: If you are new at this exercise, it is advised that you use a spotter. If no spotter is available, then be conservative with the amount of weight used. Also, beware of letting the bar drift too far forward. You want the bar to fall on your middle chest and nowhere else. Variations: This exercise can also be performed with an e-z bar using the inner handle as well as dumbbells, in which case the palms of the hands will be facing each other.",
		"equipments": [
			"barbell",
			"flat bench",
			"rack"
		],
		"safety_info": "Use a spotter if you’re new; if none is available, use conservative weight. Keep elbows close to your torso, lower the bar under control to the mid-chest, and avoid letting it drift forward. Re-rack the bar securely."
	},
	{
		"name": "Dumbbell Flyes",
		"type": "strength",
		"muscle": "chest",
		"difficulty": "intermediate",
		"instructions": "Lie down on a flat bench with a dumbbell on each hand resting on top of your thighs. The palms of your hand will be facing each other. Then using your thighs to help raise the dumbbells, lift the dumbbells one at a time so you can hold them in front of you at shoulder width with the palms of your hands facing each other. Raise the dumbbells up like you're pressing them, but stop and hold just before you lock out. This will be your starting position. With a slight bend on your elbows in order to prevent stress at the biceps tendon, lower your arms out at both sides in a wide arc until you feel a stretch on your chest. Breathe in as you perform this portion of the movement. Tip: Keep in mind that throughout the movement, the arms should remain stationary; the movement should only occur at the shoulder joint. Return your arms back to the starting position as you squeeze your chest muscles and breathe out. Tip: Make sure to use the same arc of motion used to lower the weights. Hold for a second at the contracted position and repeat the movement for the prescribed amount of repetitions.  Variations: You may want to use a palms facing forward version for different stimulation.",
		"equipments": [
			"dumbbells",
			"flat bench"
		],
		"safety_info": "Keep a slight bend in your elbows to protect the biceps tendon; avoid locking out and keep the arms fixed so movement occurs only at the shoulder. Lower in a slow, wide arc only until you feel a chest stretch (don’t overstretch), then return along the same path with control and steady breathing."
	},
	{
		"name": "Low-cable cross-over",
		"type": "strength",
		"muscle": "chest",
		"difficulty": "intermediate",
		"instructions": "To move into the starting position, place the pulleys at the low position, select the resistance to be used and grasp a handle in each hand. Step forward, gaining tension in the pulleys. Your palms should be facing forward, hands below the waist, and your arms straight. This will be your starting position. With a slight bend in your arms, draw your hands upward and toward the midline of your body. Your hands should come together in front of your chest, palms facing up. Return your arms back to the starting position after a brief pause.",
		"equipments": [
			"cable machine",
			"single-grip handles"
		],
		"safety_info": "Set pulleys low and step forward carefully to create tension. Keep a slight bend in the elbows, control the motion without letting the stack slam, and avoid excessive weight to reduce shoulder strain."
	},
	{
		"name": "Incline dumbbell bench press",
		"type": "strength",
		"muscle": "chest",
		"difficulty": "intermediate",
		"instructions": "Lie back on an incline bench with a dumbbell in each hand atop your thighs. The palms of your hands will be facing each other. Then, using your thighs to help push the dumbbells up, lift the dumbbells one at a time so that you can hold them at shoulder width. Once you have the dumbbells raised to shoulder width, rotate your wrists forward so that the palms of your hands are facing away from you. This will be your starting position. Be sure to keep full control of the dumbbells at all times. Then breathe out and push the dumbbells up with your chest. Lock your arms at the top, hold for a second, and then start slowly lowering the weight. Tip Ideally, lowering the weights should take about twice as long as raising them. Repeat the movement for the prescribed amount of repetitions. When you are done, place the dumbbells back on your thighs and then on the floor. This is the safest manner to release the dumbbells.  Variations: You can use several angles on the incline bench if the bench you are using is adjustable. Another variation of this exercise is to perform it with the palms of the hands facing each other. Also, you can perform the exercise with the palms facing each other and then twisting the wrist as you lift the dumbbells so that at the top of the movement the palms are facing away from the body. I personally do not use this variation very often as it seems to be hard on my shoulders.",
		"equipments": [
			"dumbbells",
			"incline bench"
		],
		"safety_info": "Keep full control of the dumbbells, use a slow and controlled tempo (lower twice as long as you lift), and when finished place the dumbbells onto your thighs before the floor to release safely. Avoid twisting variations if they cause shoulder discomfort."
	},
	{
		"name": "Pushups",
		"type": "strength",
		"muscle": "chest",
		"difficulty": "intermediate",
		"instructions": "Lie on the floor face down and place your hands about 36 inches apart while holding your torso up at arms length. Next, lower yourself downward until your chest almost touches the floor as you inhale. Now breathe out and press your upper body back up to the starting position while squeezing your chest. After a brief pause at the top contracted position, you can begin to lower yourself downward again for as many repetitions as needed.  Variations: If you are new at this exercise and do not have the strength to perform it, you can either bend your legs at the knees to take off resistance or perform the exercise against the wall instead of the floor. For the most advanced lifters, you can place your feet at a high surface such as a bench in order to increase the resistance and to target the upper chest more.",
		"equipments": [],
		"safety_info": "Lower under control until the chest almost touches the floor; inhale on the way down and exhale on the way up. If you can’t perform a full push-up, use the knee or wall variation. For advanced variations with feet elevated, place them on a secure, stable surface (e.g., a bench)."
	},
	{
		"name": "Barbell Bench Press - Medium Grip",
		"type": "strength",
		"muscle": "chest",
		"difficulty": "intermediate",
		"instructions": "Lie back on a flat bench. Using a medium width grip (a grip that creates a 90-degree angle in the middle of the movement between the forearms and the upper arms), lift the bar from the rack and hold it straight over you with your arms locked. This will be your starting position. From the starting position, breathe in and begin coming down slowly until the bar touches your middle chest. After a brief pause, push the bar back to the starting position as you breathe out. Focus on pushing the bar using your chest muscles. Lock your arms and squeeze your chest in the contracted position at the top of the motion, hold for a second and then start coming down slowly again. Tip: Ideally, lowering the weight should take about twice as long as raising it. Repeat the movement for the prescribed amount of repetitions. When you are done, place the bar back in the rack.  Caution: If you are new at this exercise, it is advised that you use a spotter. If no spotter is available, then be conservative with the amount of weight used. Also, beware of letting the bar drift too far forward. You want the bar to touch your middle chest and nowhere else. Don't bounce the weight off your chest. You should be in full control of the barbell at all times.",
		"equipments": [
			"barbell",
			"flat bench",
			"bench press rack",
			"weight plates"
		],
		"safety_info": "Use a spotter if you’re new; if lifting alone, use conservative weights. Keep the bar path over your middle chest—don’t let it drift forward. Do not bounce the bar off your chest; lower under control (slower than the press) and maintain full control when unracking and racking the bar."
	},
	{
		"name": "Chest dip",
		"type": "strength",
		"muscle": "chest",
		"difficulty": "intermediate",
		"instructions": "For this exercise you will need access to parallel bars. To get yourself into the starting position, hold your body at arms length (arms locked) above the bars. While breathing in, lower yourself slowly with your torso leaning forward around 30 degrees or so and your elbows flared out slightly until you feel a slight stretch in the chest. Once you feel the stretch, use your chest to bring your body back to the starting position as you breathe out. Tip: Remember to squeeze the chest at the top of the movement for a second. Repeat the movement for the prescribed amount of repetitions.  Variations: If you are new at this exercise and do not have the strength to perform it, use a dip assist machine if available. These machines use weight to help you push your bodyweight. Otherwise, a spotter holding your legs can help. More advanced lifters can add weight to the exercise by using a weight belt that allows the addition of weighted plates.",
		"equipments": [
			"parallel bars",
			"dip assist machine",
			"weight belt",
			"weight plates"
		],
		"safety_info": "Lower yourself slowly with torso ~30° forward and only until a slight chest stretch; keep control and breathe (inhale down, exhale up). Use an assist machine or a spotter if you lack strength. Add weight only if you are experienced."
	},
	{
		"name": "Wide-Grip Decline Barbell Bench Press",
		"type": "strength",
		"muscle": "chest",
		"difficulty": "beginner",
		"instructions": "Lie back on a decline bench with the feet securely locked at the front of the bench. Using a wide, pronated (palms forward) grip that is around 3 inches away from shoulder width (for each hand), lift the bar from the rack and hold it straight over you with your arms locked. The bar will be perpendicular to the torso and the floor. This will be your starting position. As you breathe in, come down slowly until you feel the bar on your lower chest. After a second pause, bring the bar back to the starting position as you breathe out and push the bar using your chest muscles. Lock your arms and squeeze your chest in the contracted position, hold for a second and then start coming down slowly again. Tip: It should take at least twice as long to go down than to come up. Repeat the movement for the prescribed amount of repetitions.  Caution:  If you are new at this exercise, it is advised that you use a spotter. If no spotter is available, then be conservative with the amount of weight used. Also, beware of letting the bar drift too far forward. You want the bar to fall on your middle chest and nowhere else. Don't bounce the weight off your chest. You should be in full control of the barbell at all times.  Variations: You can use dumbbells for this exercise as well as exercise bands. Same as the Decline Barbell Bench Press but with a wider grip.",
		"equipments": [
			"barbell",
			"decline bench",
			"barbell rack"
		],
		"safety_info": "Secure your feet on the decline bench and use a spotter if you’re new; if no spotter, use conservative weight. Lower the bar under control (slow eccentric), don’t bounce it off your chest, and keep the bar path over your lower–middle chest—do not let it drift forward. Maintain full control and lock out safely."
	},
	{
		"name": "Cable Crossover",
		"type": "strength",
		"muscle": "chest",
		"difficulty": "intermediate",
		"instructions": "To get yourself into the starting position, place the pulleys on a high position (above your head), select the resistance to be used and hold the pulleys in each hand. Step forward in front of an imaginary straight line between both pulleys while pulling your arms together in front of you. Your torso should have a small forward bend from the waist. This will be your starting position. With a slight bend on your elbows in order to prevent stress at the biceps tendon, extend your arms to the side (straight out at both sides) in a wide arc until you feel a stretch on your chest. Breathe in as you perform this portion of the movement. Tip: Keep in mind that throughout the movement, the arms and torso should remain stationary; the movement should only occur at the shoulder joint. Return your arms back to the starting position as you breathe out. Make sure to use the same arc of motion used to lower the weights. Hold for a second at the starting position and repeat the movement for the prescribed amount of repetitions.  Variations: You can vary the point in front of you where your arms meet.",
		"equipments": [
			"cable crossover machine",
			"pair of single-grip cable handles"
		],
		"safety_info": "Set pulleys above head and use a controlled arc. Keep a slight bend in the elbows to reduce biceps tendon stress. Keep torso still with movement only at the shoulders, avoid excessive stretch, and use a manageable weight."
	}
]

Page 4: Wellness / Motivation Page
What it shows:
Daily quotes
Reflection prompts
API Used:
ZenQuotes API
Output:
Quote
Author
example get: 
https://zenquotes.io/api/today

example output: 
[
	{
		"q": "Without struggle, no progress and no result. Every breaking of habit produces a change in the machine.",
		"a": "G.I. Gurdjieff",
		"h": "<blockquote>&ldquo;Without struggle, no progress and no result. Every breaking of habit produces a change in the machine.&rdquo; &mdash; <footer>G.I. Gurdjieff</footer></blockquote>"
	}
]


Page 5: Weather Insights Page
What it shows:
Current weather
Workout suggestion
API Used:
OpenWeatherMap API
Input: city or coordinates
Output:
Temperature
Weather description 

example get: 
https://api.openweathermap.org/data/2.5/weather?lat=38.9897&lon=-76.9378&appid=40337fa46b5c93f20da7fb8cd2c2de59&units=imperial

example output: 

{
	"coord": {
		"lon": -76.9432,
		"lat": 38.9922
	},
	"weather": [
		{
			"id": 802,
			"main": "Clouds",
			"description": "scattered clouds",
			"icon": "03d"
		}
	],
	"base": "stations",
	"main": {
		"temp": 76.12,
		"feels_like": 75.87,
		"temp_min": 76.12,
		"temp_max": 76.12,
		"pressure": 1013,
		"humidity": 52,
		"sea_level": 1013,
		"grnd_level": 1005
	},
	"visibility": 10000,
	"wind": {
		"speed": 10.78,
		"deg": 312,
		"gust": 15.79
	},
	"clouds": {
		"all": 37
	},
	"dt": 1776439381,
	"sys": {
		"country": "US",
		"sunrise": 1776421686,
		"sunset": 1776469567
	},
	"timezone": -14400,
	"id": 4351977,
	"name": "College Park",
	"cod": 200
}