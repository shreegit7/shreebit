

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI?.trim();

let client;
let clientPromise;

if(!uri){
    throw new Error("Missing MONGODB_URI. Set it to your MongoDB Atlas connection string.");
}

if(process.env.NODE_ENV === "development"){
    if(!global._mongoClientPromise){
        client = new MongoClient(uri);
        global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
}else{
    client = new MongoClient(uri);
    clientPromise = client.connect();
}

export default clientPromise;
