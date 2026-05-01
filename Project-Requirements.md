# Project Requirements

You will need to create your OWN GITHUB (and make it Public) and submit the Link + Deploy the Project to Vercel
My Github Link: https://github.com/tanikajangam/HealthSphere


You must use the template from Week 12, to start your project, do not use random project layouts, you will have issues
- the index.js, package-lock.json, and package.json are all files that are copied over from that template. There is a node-modules folder that was also in the template, that hasn't been copied over since it's too large. 

Final Reports
Each project is expected to submit:
README (Top Half of README.md) - 15pts
Title of your project
Description of your project
Description of target browsers (iOS? Android? Which ones?)
Link to Developer Manual


Developer Manual (bottom half of your README.md) - 15pts
The audience of this document is future developers who will take over your system.
They know technical terms and have general knowledge about web applications, but do not have knowledge about your system design.
You need to provide a technical document so that future developers can start setting up the application on their local machines, and keep working on the system development after you leave the team.
Your Developer Manual covers:
How to install your application and all dependencies
How to run your application on a server
How to run any tests you have written for your software
The API for your server application - all GET, POST, PATCH, etc endpoints, and what they each do
A clear set of expectations around known bugs and a road-map for future development.
Documentation needs to be written in Markdown (MD) files, nicely formatted
Documentation should be included in each team’s final code submission.
Documentation should be saved in your main project directory under "docs"

Minimum Code Guidelines
Front End - 80pts
Front end accesses data fully through FetchAPI data loads (30 pts)
Minimum 3 Fetch Calls
Front end is styled using contemporary CSS (10 pts)
Front end styles appear similar on all contemporary desktop browsers (10 pts)
Front End must use 2 Javascript Libraries (20 pts)
This can be any libraries
Suggestions: Charting Libraries (Chart JS), Picture Slider, Anything be creative!
Axios, Supabase, libraries that do not provide front-end functionality do NOT count (Ask me if you are unsure!)
Minimum 3 application pages: (30 pts)
Home Page
About Page
Project Specific Functionality Page
This is core functionality for your application, this should likely use a Rest API, and the JS Library
Back End - 50pts
Successful connection to external data source - Specifically a Supabase Database (25 pts)
2 API end-points you have authored, which: (25 pts)
1 Must Retrieve Data from your database
1 Can either Write Data to your DB or Can get data from some external provider and manipulate it in some manner
BOTH of these API’s MUST be used by the Front-End
Deployment - 40pts
This project must be Deployed to Vercel and work
