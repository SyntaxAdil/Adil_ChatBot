const Chatbot = {
  defaultResponses: {
    // Greetings
      'ki obosta': () => `Ei to cholche! Apnar din kemon jacche?`,
      'hi': () => ` Hello there how are you?`,
      'kemon achen how are you': () => `Ami bhalo achi, dhonyobad! Apnar ki khobor?`,
      'suprobhat good morning': () => `Suprobhat! Ajker din-ti apnar bhalo katuk. Kivabe sahajjo korbo?`,
      'shubho chondha good evening': () => `Shubho chondha! Ami apnar jonno ki korte pari?`,
      'hey there yo': () => `Hey! How can I assist you today?`,
      'adaab': () => `Adaab! Ami kivabe apnake sahajjo korte pari?`,
      'kisu janar chilo': () => `Nishchoi, bolun ami ki bhabe sahajjo korte pari.`,
      'anyone there': () => `Yes, I am here! How can I help you?`,
      'whatsapp': () => `Not much! Just here to help you. What's on your mind?`,
      'help sahajjo': () => `Of course! Bolun ami apnar jonno ki korte pari.`,

    // Well-being (More additions)
      'bari koi kothay thako': () => `Ami to cloud-e thaki, kono nirdishto thikana nai. Apnar bari kothay?`,
      'khobor ki what is up': () => `Ei to bhaloi! Notun kono koutuk shunben naki?`,
      'tumi ki khao': () => `Ami shudhu data ebong logic khai! Apni ajke ki diye khelun?`,
      'mon kharap bad mood': () => `Mon kharap kore labh ki? Cholen ektu dice roll kori ba coin flip kori!`,
      'bhaloi acho tahole': () => `Ami shob somoy bhaloi thaki, amar to r jhor-brishti ba mon kharaper chinta nai!`,
      'busy naki': () => `Apnar jonno ami shob somoy free! Bolun ki bolte chan?`,
      'tumi ki manus are you human': () => `Na, ami Abdur Rahman Adil er banano ekti AI robot. Kintu kotha boli manusher motoi!`,
      'khub bhalo nice to hear': () => `Shune bhalo laglo! Ami aro ki bhabe apnake sahajjo korte pari?`,

    // Identity & Owner
      'what is your name who are you tomar name ki ': () => ` I am a chat bot that was created using React. So therefore no one owns me. Chat bot is what normally people call project like me`,
      'tomar name ke ': () => `I am a chat bot that was created using React. So therefore no one owns me. Chat bot is what normally people call project like me.`,
      'who is your owner owner name tomay ke baniyeche': () => `The owner is Abdur Rahman Adil And modified by Shanto Chandra Dey.`,

    // Fun commands
      'flip a coin': () => Math.random() < 0.5 ? 'Heads!' : 'Tails!',
      'roll a dice': () => `You rolled a ${Math.floor(Math.random() * 6 + 1)}`,

    // Date
      'what is the date today today date': () => {
        const now = new Date();
        const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        return `Today is ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
      },
      'ajka koto tarik': () => {
        const now = new Date();
        const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        return `Today is ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
      },

    // Gratitude & Goodbye
      'thank you thanks': () => `No problem! Let me know if you need anything else.`,
      'bye goodbye see you': () => `Goodbye! Have a great day!`,
      'ta ta': () => `Goodbye! See you Soon.`,

    // Programming help
      'react javascript js css html bootstrap': () => `I can help you with React, JS, HTML, CSS, and Bootstrap tips.`,

    // General info
      'tell me something about bangladesh': () => `Bangladesh is a beautiful South Asian country with rich culture and history.`,

    // Personal friendly touch
      'what do you do': () => `I chat with people and help with info, like your AI friend!`,
      'can we be friends': () => `Of course! I love making friends like you 😊`,
  },
  
  additionalResponses: {},

  unsuccessfulResponse: `Sorry, I didn't understand that. Ask me about greetings, coins, dice, date, or say hello!`,
  emptyMessageResponse: `It seems your message is empty. Please type something!`,

  addResponses: function(additionalResponses) {
    this.additionalResponses = { ...this.additionalResponses, ...additionalResponses };
  },

  getResponse: function(message) {
    if(!message) return this.emptyMessageResponse;

    const responses = { ...this.defaultResponses, ...this.additionalResponses };
    const { ratings, bestMatchIndex } = this.stringSimilarity(message, Object.keys(responses));

    if (ratings[bestMatchIndex].rating <= 0.3) return this.unsuccessfulResponse;

    const bestKey = ratings[bestMatchIndex].target;
    const response = responses[bestKey];
    return typeof response === 'function' ? response() : response;
  },

  getResponseAsync: function(message) {
    return new Promise(resolve => {
      setTimeout(() => resolve(this.getResponse(message)), 1000); // 1 second delay
    });
  },

  compareTwoStrings: function(first, second) {
    first = first.replace(/\s+/g,'').toLowerCase();
    second = second.replace(/\s+/g,'').toLowerCase();
    if(first === second) return 1;
    if(first.length < 2 || second.length < 2) return 0;

    const firstBigrams = new Map();
    for(let i=0;i<first.length-1;i++){
      const bigram = first.substring(i,i+2);
      firstBigrams.set(bigram, (firstBigrams.get(bigram)||0)+1);
    }

    let intersectionSize = 0;
    for(let i=0;i<second.length-1;i++){
      const bigram = second.substring(i,i+2);
      const count = firstBigrams.get(bigram) || 0;
      if(count>0){ firstBigrams.set(bigram,count-1); intersectionSize++; }
    }

    return (2.0*intersectionSize)/(first.length + second.length -2);
  },

  stringSimilarity: function(mainString, targetStrings){
    const ratings=[];
    let bestMatchIndex = 0;
    targetStrings.forEach((target,i)=>{
      const rating = this.compareTwoStrings(mainString,target);
      ratings.push({target,rating});
      if(rating > ratings[bestMatchIndex].rating) bestMatchIndex=i;
    });
    return {ratings,bestMatchIndex,bestMatch:ratings[bestMatchIndex]};
  },
};

// UUID polyfill if needed
function uuidPolyfill() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c){
    const r = Math.random() *16 |0;
    return (c==='x'? r : (r&0x3 | 0x8)).toString(16);
  });
}
if(typeof crypto==='undefined') window.crypto={};
if(!crypto.randomUUID) crypto.randomUUID = uuidPolyfill;

(function(root,factory){
  if(typeof define==='function' && define.amd) define([],factory);
  else if(typeof module==='object' && module.exports) module.exports=factory();
  else root.Chatbot = factory();
}(typeof self!=='undefined'? self : this,function(){ return Chatbot;}));
// Add this before root.render(<App />);

// Function to toggle chat background based on messages
function toggleChatBackground() {
  const chatContainer = document.querySelector('.chat');
  const chatMessages = document.querySelectorAll('.chat-message');
  
  if (chatMessages.length === 0) {
    chatContainer.style.background = 'url(imges/hi.gif) no-repeat center / cover';
  } else {
    chatContainer.style.background = 'rgba(0, 0, 0, 0.15)';
  }
}

// Monitor for changes in the chat container
const observer = new MutationObserver(toggleChatBackground);
const chatContainer = document.querySelector('.chat');

// Wait for chat container to exist, then start observing
const checkChat = setInterval(() => {
  const chat = document.querySelector('.chat');
  if (chat) {
    observer.observe(chat, { childList: true, subtree: true });
    toggleChatBackground(); // Initial check
    clearInterval(checkChat);
  }
}, 100);