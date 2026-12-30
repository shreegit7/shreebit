import clientPromise from "@/lib/mongodb";

export async function POST(request) {
    const body = await request.json();
    if (
        typeof body?.url !== "string" ||
        typeof body?.shortenedUrl !== "string" ||
        !body.url.trim() ||
        !body.shortenedUrl.trim()
    ) {
        return Response.json({
            success: false,
            error: true,
            message: "URL and shortened URL are required!",
        }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("shreebit");
    const collection = db.collection("urls");

    //check if the short URL exists
     const doc = await collection.findOne({ shortenedUrl: body.shortenedUrl.trim() });
     if (doc) {
         return Response.json({ success: false, 
            error: true, 
            message: "Short URL already exists!" }, { status: 409 });
     }

   await collection.insertOne({
        url: body.url.trim(),
        shortenedUrl: body.shortenedUrl.trim(),
    })

  return Response.json({ success: true, error:false, message: "URL generated successfully!" });
}
