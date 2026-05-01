
Problem
What is the problem you're hoping to solve?
Tons of college students (myself include) struggle to be balanced and consistent across important lifestyle routines that prepare them for the future int erms of fitness, nutrition and productivity we encounter daily. I think there are tons of “specialized” apps that provide individualized tracking in terms of sleep, workouts, tracking nutrition, etc and while these are good, there’s no “holistic” centralized dashboard. The lack thereof makes users burnout and inconsistent routines. 
Who are the people who care about this problem (the stakeholders - could be a group of people or a company or the general public)?
The main stakeholders are college students or people who are trying to achieve a more balanced lifestyle in terms of health and productivity. Other stakeholders can include universities promoting the wellness of students or health technology startups. 
How would your proposed system solve the information problem?
This proposed system would solve these information problems to provide centralized recommendations, track progress and optimize habits using public API data to engrain meaningful daily decisions. What are the best workouts for today? Should I workout outdoors or indoors? What are different mental wellness prompts that are relevant to my day to day mood? This project proposal encompasses a dashboard that has recommendations and analytics relating to nutrition, mental health and workouts. 
Explain which API(s) you've chosen to work with, and why (what's your information problem)?
Nutrition API: https://developer.edamam.com/ : analyzes foods and meals and provides personal nutrition recommendations
Exercise DB API: https://api-ninjas.com/api/exercises : Gives workout data based on the muscle group and difficulty, and provides smart workout recommendations
Weather API: https://openweathermap.org/api : based on the weather, determines if workouts outdoors are feasible and we can use this information to figure out hydration levels needed for the day
 Mental Wellness API:  https://zenquotes.io/ : Providing daily motivations or introspection prompts to allow the user to reflect on their day. 
A description of the front-end technology you expect to use to make your application: 
For this project we’ll be using React, which will allow me to create dashboards that render dynamically with a responsive design. 
In terms of visualizations, we’ll have cards representing the dy, and smaller charts for weekly progress. We can also create heatmaps or scatterplots relating to consistency over the course of the year. 


Technology Decisions
Frontend: React + Vite, Tailwind CSS (professional UI quality), Chart.js and Vercel. This will be responsible for creating professional UIs efficiently using components and chart.js for clear visualizations. Vercel will be used for deploying the web application. 
Backend: Next.js, Express.js, TypeScript: This will be responsible for making requests to the public APIs, and processing the input data to send to the database. 
Database: Supabase: Stores user profiles, activity and nutrition logs, workout history, and generated recommendations and weekly performance summaries for long term tracking. 
