const { MongoClient } = require("mongodb")

const url = "mongodb+srv://muhit:Sadman10@ssmuhit.o70ykr7.mongodb.net/?appName=ssmuhit"
const mongoClient = new MongoClient(url,{})
const dbClient = mongoClient.connect()

export default dbClient;