const Chatbot = {
  defaultResponses: {
    // Greetings
    'hello hi hey': () => `Hello! How can I help you?`,
    'assalamu alaikum salaam': () => `Walaikum assalam!`,
    'namaste nomoskar pranam': () => `Nomoskar! Kivabe sahajjo korbo apnake.`,
    'valo achi': () => `Shune valo laglo ,Ami Kivabe sahajjo korbo apnake?.`,

    // Well-being
    ' ki koro': () => `Ekjon Ajaira manus er sathe kotha boli.. Apni ki koren?`,
    ' kamon acho': () => `Ami AI, ami apnar moto kharap thakte pari na. Apni kemon achen?`,
    'how are you': () => `I'm doing great! How can I assist you today?`,

    // Identity & Owner
    'what is your name who are you tomar name ki ': () => `I am Adil's Assistant.`,
    'who is your owner owner name tomay ke baniyeche': () => `The owner is Abdur Rahman Adil.`,

    // Fun commands
    'flip a coin': () => Math.random() < 0.5 ? 'Heads!' : 'Tails!',
    'roll a dice': () => `You rolled a ${Math.floor(Math.random() * 6 + 1)}`,

    // Date
    'what is the date today today date': () => {
      const now = new Date();
      const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      return `Today is ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
    },

    // Gratitude & Goodbye
    'thank you thanks': () => `No problem! Let me know if you need anything else.`,
    'bye goodbye see you': () => `Goodbye! Have a great day!`,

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
