const mongoose = require('mongoose');

const MONGO_URI ='mongodb+srv://reishenrique260_db_user:henrique123@clusterteste.o7pa5df.mongodb.net/teste?appName=ClusterTeste';

async function connectDatabase() {
  await mongoose.connect(MONGO_URI);
  console.log('MongoDB conectado com sucesso.');
}

module.exports = connectDatabase;