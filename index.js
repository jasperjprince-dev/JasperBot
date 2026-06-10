console.log("Script begin");

require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/jspbot-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/jspbot-fight", async ({ command, ack, respond }) => {
  await ack()
  const num = Math.round(2*Math.random());
  if (num==0){
    await respond({text: 'Rock!'});
  }
  if (num==1){
    await respond({text: 'Scissors!'});
  }
  if (num==2){
    await respond({text: 'Paper!'});
  }
});

app.command("/jspbot-joke", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
    await respond({
      text:
`${response.data.setup}

${response.data.punchline}`
    });
  } catch (err) {
    await respond({ text: "Sorry! My funny bone's all outta juice. ERROR:FAILED TO FETCH JOKE" });
  }
});

(async () => {
  try {
    await app.start();
    console.log("bot is running!");
  } catch (error) {
    console.error("Failed to start:", error);
  }
})();
