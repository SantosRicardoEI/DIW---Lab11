import { BASE_URL, BUY_ENDPOINT } from '@/config/urls'

export async function POST(request: Request) {
    const body = await request.json()

    const response = await fetch(BASE_URL + BUY_ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    })

    const data = await response.json()

    return Response.json(data, {
        status: response.status
    })
}