const {Client,GatewayIntentBits,EmbedBuilder}=require('discord.js');
const client=new Client({intents:[GatewayIntentBits.Guilds,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent]});
const PREFIX='.';
client.on('messageCreate',async m=>{
 if(m.author.bot||!m.content.startsWith(PREFIX))return;
 const [cmd,...args]=m.content.slice(1).split(/ +/);
 if(cmd==='ping') return m.reply('Pong!');
 if(cmd==='say'){const t=args.join(' '); if(!t)return; await m.channel.send(t);}
 if(cmd==='embed'){const t=args.join(' '); if(!t)return;
 const e=new EmbedBuilder().setTitle('Thông báo').setDescription(t).setColor(0x00BFFF).setTimestamp();
 await m.channel.send({embeds:[e]});}
});
client.once('ready',()=>console.log(client.user.tag+' online'));
client.login(process.env.TOKEN);
