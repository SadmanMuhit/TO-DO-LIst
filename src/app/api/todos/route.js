import dbClient from "@/db/dbClient";
import { NextResponse } from "next/server";

export async function GET(rq) {
  const client = await dbClient;
  const db = client.db("nextjs_db")
  const collection = db.collection("todos")
  const todos = await collection.find({}).toArray()
  return NextResponse.json(todos);
}
