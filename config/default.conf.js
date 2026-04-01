let isLocal = true;
let port = "3004";
let baseUrl = "http://localhost:" + port, frontUrl = "http://localhost:3000";

if (!isLocal) {
  baseUrl = "https://magento.rockvillegroup.com:" + port;
  frontUrl = "https://magento.rockvillegroup.com";
}
module.exports = {
  debug: true,
  isLocal: isLocal,
  jwtPrivateKey: "app_jwtPrivateKey",
  db: "mongodb://127.0.0.1:27017/mobilos_us?directConnection=true",
  port: port,
  baseUrl: baseUrl,
  frontUrl: frontUrl,
  smsUrl: "http://172.30.100.100:8008/tagname/send-sms",
  eMailer: {
    "email": "no.reply.hashtag@gmail.com",
    "password": "123"
  },
}