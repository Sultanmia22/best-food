import { connect } from "@/lib/dbConnect";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
const feedbackCollection = connect('feedbacks')

export async function GET(request) {

    const result = await feedbackCollection.find().toArray();
    return NextResponse.json(result || [])

};

export async function POST(request) {

    const { message } = await request.json()
    const newFeedback = { message, data: new Date().toISOString() }
    const result = await feedbackCollection.insertOne(newFeedback)
    // revalidatePath('/feedback')
    return NextResponse.json(result);

}