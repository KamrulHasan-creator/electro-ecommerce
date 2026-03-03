const mongoose = require('mongoose');

const uri = 'mongodb://Electro:1234@cluster0-shard-00-00.xxxxx.mongodb.net:27017,cluster0-shard-00-01.xxxxx.mongodb.net:27017,cluster0-shard-00-02.xxxxx.mongodb.net:27017/myDB?replicaSet=atlas-xxxxx-shard-0&ssl=true&authSource=admin';

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));