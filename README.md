# Adil ChatBot 🤖

A simple, interactive chatbot web application built with React that responds to user messages with predefined responses and string similarity matching.

## Features ✨

- **Interactive Chat Interface** - Clean and responsive design
- **Smart Response Matching** - Uses string similarity algorithm to understand user messages
- **Multiple Language Support** - Responds in English and Bangla
- **Real-time Responses** - Simulated typing delay for natural conversation flow
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop

## Demo Messages 💬

Try these messages with the chatbot:

**Greetings:**
- "hello", "hi", "hey"
- "assalamu alaikum", "salaam"
- "namaste", "nomoskar"

**Questions:**
- "what is your name"
- "who are you"
- "who is your owner"
- "how are you"
- "kamon acho"

**Fun Commands:**
- "flip a coin"
- "roll a dice"
- "what is the date today"

**General:**
- "tell me something about bangladesh"
- "can we be friends"
- "thank you", "bye"

The chatbot uses fuzzy string matching, so variations of these phrases will also work!

## Project Structure 📁

```
├── index.html          # Main HTML file with React components
├── chatbot.js          # Chatbot logic and response handling
└── images/
    ├── robot.png       # Robot avatar
    ├── user.png        # User avatar
    └── loading.gif     # Loading animation
```

## Installation & Usage 🚀

1. Clone or download this repository
2. Make sure you have the image assets in the `imges/` folder:
   - `robot.png`
   - `user.png`
   - `loading.gif`
3. Open `index.html` in your browser
4. Start chatting!

No build process or npm installation required - it runs directly in the browser.

## Technologies Used 🛠️

- **React** - UI component library
- **Vanilla JavaScript** - Core chatbot logic
- **CSS3** - Styling and responsive design
- **String Similarity Algorithm** - For intelligent message matching

## Customization 🎨

You can easily add more responses by modifying the `defaultResponses` object in `chatbot.js`:

```javascript
Chatbot.addResponses({
  'your keywords here': () => `Your custom response`
});
```

## Browser Compatibility 🌐

Works on all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge

## Credits 💙

Built by **Abdur Rahman Adil**

Special thanks to **SuperSimpleDev** for the React CDN libraries that made this project possible without requiring a complex build setup.

---

*Feel free to customize and extend this chatbot for your own projects!* 😊