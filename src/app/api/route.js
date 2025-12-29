
export const feedback = [

    {
        id: 1,
        message: 'food very testy',
    },

     {
        id: 2,
        message: 'weater behaviour is not good',
    },

]

export async function GET(request) {

    return Response.json({
        status: 200,
        message: 'Yahooo!. API created'
    })

}