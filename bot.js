const express = require('express');
const MessagingResponse = require('twilio').twiml.MessagingResponse;

const app = express();
app.use(express.urlencoded({ extended: false }));

app.post('/whatsapp', (req, res) => {
  const incomingMsg = req.body.Body.trim().toLowerCase();
  const twiml = new MessagingResponse();

  let responseText = '';
  
  if (incomingMsg.includes('hello')) {
    responseText = 'Hello! I am your WhatsApp bot.';
  } else if (incomingMsg.includes('help')) {
    responseText = 'I can help with:\n- Weather\n- Jokes\n- Math\nTry "weather", "joke", or "math 2+2"';
  } else if (incomingMsg.includes('weather')) {
    responseText = 'Today: Sunny, 72°F. Perfect weather!';
  } else if (incomingMsg.includes('joke')) {
    responseText = 'Why don\'t scientists trust atoms? Because they make up everything!';
  } else if (incomingMsg.includes('math')) {
    try {
      const expression = incomingMsg.replace('math', '').trim();
      const result = eval(expression);
      responseText = `Result: ${result}`;
    } catch (e) {
      responseText = 'Invalid math expression. Try "math 2+2"';
    }
  } else {
    responseText = 'Try "hello", "help", "weather", "joke", or "math 2+2"';
  }

  twiml.message(responseText);
  res.type('text/xml').send(twiml.toString());
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});