import { NextResponse } from "next/server";

export async function GET(request: Request) {
  let date = new Date();
  let userRequest = await fetch("https://randomuser.me/api/");
  let userJson = await userRequest.json();

  return NextResponse.json({
    timestamp: date.getTime(),
    randomUserData: userJson,
  });
}
