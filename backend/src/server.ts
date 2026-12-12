import "dotenv/config";
import app from "./app";
import { connectDB } from "./config/db";

async function startServer(): Promise<void> {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is required");
  }

  await connectDB(mongoUri);
  app.listen(process.env.PORT , ()=>{
    console.log(`Sever is running at: ${process.env.PORT}`)
  });
}

startServer();
