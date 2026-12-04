# Am I Sure?

## Overview

Am I Sure? is a platform that allows you to test your skills in distinguishing between AI-generated and human-created content!

## Theme Connection

Our app is designed to help users improve their skills in detecting AI generated content.
This lines up with the older and wiser theme, particularly in an age where AI content is beginning to dominate.
We further reinforce this by providing the user with various ways to see their improvement in real-time, whether
it is their score immediately after completing a quiz, or their lifetime account average stats.
In other words, use our app, and you will grow wiser!

---

## Features

- Authentication that initializes user ID fields and also statistics
- Dynamically generating quiz questions with a simple true/false answer system
- Automatic quiz marking script that gives user their score in various formats
- Unique saved sessions for each user, and gets stored in the Firestore when completed
- Responsive design for desktop and mobile

---

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript, Bootstrap
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Backend**: Firebase for hosting
- **Database**: Firestore

---

## Usage

To run the application locally:

1.  **Clone** the repository.
2.  **Install dependencies** by running `npm install` in the project root directory.
3.  **Start the development server** by running the command: `npm run dev`.
4.  Open your browser and visit the local address shown in your terminal (usually `http://localhost:5173` or similar).

Once the application is running:

1.  Log into the app or sign up to generate your user ID
2.  Press "play a quiz!" on the home page to jump right in
3.  Complete the quiz, and see your results!
4.  Attempt the quiz as many times as you need, and check your average score for all the attempts

---

## Project Structure

```
1800_202630/
├── src/
│   ├──components/
│   │  ├──site-footer.js
│   │  ├──site-navbar.js
│   ├── addQuestions.js
|   ├── app.js
|   ├── authentication.js
|   ├── callToAction.js
|   ├── completeQuiz.js
|   ├── firebaseConfig.js
|   ├── loginSignup.js
|   ├── main.js
|   ├── userSessions.js
|   └──  UserStats.js
├── styles/
│   └── style.css
├── public/
├── images/
├── quizzes/
|   └── quiz-text.html
├── games/
├── index.html
├── stats.html
├── login.html
├── games.html
├── package.json
├── README.md
```

---

## Contributors

- **Damir B.** - BCIT CST Student with a passion for things like games, art, and having fun!

- **Rayyan** - BCIT CST Student with a knack for both camping and playing games inside. Fun fact:
  Mostly handled backend & JavaScript side of the project, such as the quiz feature and makeshift session handling.

---

## Acknowledgments

- Some parts of code were taken from or inspired by COMP 1800 demo examples
- All sources from question content are linked on complete-quiz.html
- You may also view them in addQuestions.js

---

## Limitations and Future Work

### Limitations

- Limited preset quiz questions
- UI and accessibility features have much room for improvement
- 'Games' consists of placeholders

### Future Work

- Viewing user statistics over time.
- View and compare statistics to global averages
- Different formats of quizzes.
- Allow the user to customize their quiz (ex. 5 questions vs 20 questions, Shakespeare theme vs modern theme)

---

## License

This project is licensed under the MIT License. See the LICENSE file for details.
