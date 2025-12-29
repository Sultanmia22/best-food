import { connect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";

const feedbackCollection = connect('feedbacks')

export async function GET(request, { params }) {

    const { id } = await params;

    const query = { _id: new ObjectId(id) };

    const result = await feedbackCollection.findOne(query);

    return Response.json(result)

};


export async function DELETE(request, { params }) {

    const { id } = await params;

    const query = { _id: new ObjectId(id) };

    const result = await feedbackCollection.deleteOne(query);
    revalidatePath('/feedback')
    return Response.json(result);

};