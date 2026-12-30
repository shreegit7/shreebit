import { notFound, redirect } from "next/navigation";
import mongoclient from "../../lib/mongodb";

export default async function Page({ params}) {
    const shortUrl = (await params).shortUrl;
    const client = await mongoclient;
    const db = client.db("shreebit");
    const collection = db.collection("urls");

    const doc = await collection.findOne({ shortenedUrl: shortUrl });
    if (doc) {
        redirect(doc.url);
    }
    notFound();
} 
