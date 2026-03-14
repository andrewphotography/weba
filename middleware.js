import { NextResponse } from "next/server";

export function middleware(req){

if(req.nextUrl.pathname.startsWith("/admin")){

const token=req.nextUrl.searchParams.get("secret")

if(token!==process.env.ADMIN_SECRET){
return new NextResponse("Unauthorized",{status:401})
}

}

return NextResponse.next()

}

export const config={
matcher:["/admin/:path*"]
}