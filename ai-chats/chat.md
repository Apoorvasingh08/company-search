
**claude**
Upload the company list CSV (the “Download the company list” button). I need its real columns and data to build and test the search. I can have the first version ready within a few minutes of getting it.

With it, send your choices on these, since they score how you steer the AI (35 points):

Stack: plain HTML/CSS/JS (my pick, as 600 rows need no backend) or React?
Results: what should help tell near-twins apart, such as company number, state, status or old name?
Look: close to FileSure’s purple and white, or your own?
This chat counts, so export it unedited as .md into ai-chats/ and include its share link. Check the export for anything personal before making the repo public, and if there is some, ask FileSure how to handle it. You could also move to a fresh chat before uploading the CSV; if you do, this one still counts as a task chat.

Everything is due tonight at 11:59 pm, including the video.
**me**
companies
61.1 kB
**claude**
Building the page files for GitHub deployment.
I’ll check the CSV’s columns and messy bits, then build and test the search page.

The search page is ready in company-search.zip, using plain HTML/CSS/JS in purple and white. I assumed both since you sent only the CSV.

Search tests: exact names, old names, company numbers and names with one letter missing all put the right company in the top 10.
Phone: no sideways scrolling at phone width.
Known gap: searching only “pvt ltd” shows no matches.
To submit:

Unzip, push the folder to a public GitHub repo, then turn on GitHub Pages (Settings → Pages → main branch).
Open the live link on your phone and laptop. Try your own misspellings and tell me what looks or ranks wrong; those corrections are your steering evidence.
Export this chat as .md into ai-chats/, check it, and include the share link.
Record the video in your own words, without a script.
Company search
ZIP
Index
Code
·HTML
Search
Code
·JS
App
Code
·JS
how to run this in the laptop

Unzip company-search.zip, open a terminal inside the company-search folder (on Windows, type cmd in the folder’s address bar and press Enter), then run:

python -m http.server 8000
Open http://localhost:8000 in your browser. Press Ctrl+C to stop.

If python isn’t found, try py -m http.server 8000 (Windows) or python3 -m http.server 8000 (Mac/Linux).
Don’t double-click index.html; the company list won’t load that way.
**me**
PS B:\extra\internship\filesure\company-search> python -m http.server 8000
Serving HTTP on :: port 8000 (http://[::]:8000/) ...
::1 - - [30/Dec/2026 14:34:15] "GET / HTTP/1.1" 200 -
::1 - - [30/Dec/2026 14:34:15] "GET /app.js HTTP/1.1" 200 -
::1 - - [30/Dec/2026 14:34:15] "GET /search.js HTTP/1.1" 200 -
::1 - - [30/Dec/2026 14:34:16] "GET /companies.csv HTTP/1.1" 200 -
::1 - - [30/Dec/2026 14:34:16] code 404, message File not found
::1 - - [30/Dec/2026 14:34:16] "GET /favicon.ico HTTP/1.1" 404 -
**claude**
It’s working: the page, code and company list all loaded (200). The favicon.ico 404 is only the missing tab icon and doesn’t affect the search.

Open http://localhost:8000, keep that terminal running while you test, and send me anything that looks or ranks wrong.

what is the next step to complete the assignment

Push it to GitHub. Create an empty public repo named company-search on GitHub (no README), then stop the server with Ctrl+C and run this in the same folder:

git init
git add .
git commit -m "Company search"
git branch -M main
git remote add origin https://github.com/Apoorvasingh08/company-search.git
git push -u origin main
Then in the repo, go to Settings → Pages → Deploy from a branch → main, / (root) → Save. After a minute or two, your live link should be https://apoorvasingh08.github.io/company-search/

After that: test the live link on your phone, add the chat export to ai-chats/, record the video and submit. Aim to submit well before 11:59 pm.

remote: Repository not found.
fatal: repository 'https://github.com/Apoorvasingh08/company-search.git/' not found

GitHub can’t find that repo, so it hasn’t been created yet, has a different name, or your computer is signed in to another account.

Signed in as Apoorvasingh08, open https://github.com/new, name it company-search, choose Public, leave README unticked, and click Create repository.
Run:
git push -u origin main
If you named it something else, copy its URL from GitHub and run:

git remote set-url origin <URL>
git push -u origin main
If it exists and still says not found, open Windows Credential Manager → Windows Credentials, remove git:https://github.com, then push again and sign in as Apoorvasingh08.

done

Now turn on the live link: in the repo, Settings → Pages → Source: Deploy from a branch → main, / (root) → Save.

Wait a minute or two, then open https://apoorvasingh08.github.io/company-search/ on your phone and try a few misspelled names. Tell me if it loads and what looks off.

is it written on the assignment that  i can use ai and have to sharethe chats

Yes. It says “Use AI. We expect it.” and names Claude among the allowed tools.

Sharing is mandatory: every AI chat for this task, unedited, as a share link and also as a .md file in an ai-chats folder in your repo. Use a chat-export browser extension, and don’t ask AI to rewrite the chat. Without the chats and the video, the project isn’t reviewed.

okay

Next: once the live link works, export this chat as .md, put it in an ai-chats folder inside company-search, and run:

git add ai-chats
git commit -m "Add AI chats"
git push
Export again just before submitting if we chat more.

video script

Planning short talking points, not a script.
I can’t write a script: FileSure says not to ask AI for one, and reading one gets your project rejected. A few points on paper are allowed, so use these as cues and speak in your own words, with camera and screen on:

Demo: a misspelling, an old name, a company number, filters, no match, phone view.
One example: manthan logistcs → legal words like “Private Limited” are ignored → spelling is compared with one-letter tolerance → best matches first → cards show number, state and date to separate twins.
Decisions: no backend for 600 rows; plain JS instead of React. These were my suggestions, so mention them as yours only if you agree and can say why.
What could go wrong: wrong ranking or a list that doesn’t load. How you’d check: node test.js and trying searches yourself.
Steering and AI mistakes: show only what really happened. One real gap is that searching pvt ltd finds nothing.
For point 5, test the page first. If something looks wrong, ask me to fix it and show that in the video.


