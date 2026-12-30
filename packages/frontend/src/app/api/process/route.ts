import {NextRequest, NextResponse} from "next/server";
export const runtime="nodejs";

const MAX_FILE_BYTES = 4 * 1024 * 1024;
const noStore = {"Cache-Control": "private, no-store"};
export async function POST(request:NextRequest){
 try{
  const length = Number(request.headers.get("content-length"));
  if (length > MAX_FILE_BYTES + 256 * 1024) {
    return NextResponse.json({detail: "Choose a PDF of at most 4 MB."}, {status: 413, headers: noStore});
  }
  const body=await request.formData();
  const file=body.get("file");
  if(!(file instanceof File)||file.size>MAX_FILE_BYTES)return NextResponse.json({detail:"Choose a PDF of at most 4 MB."},{status:400,headers:noStore});
  const base=process.env.EDUCHAIN_BACKEND_URL||"https://educhain-backend-reddyruthvik679-8957s-projects.vercel.app";
  const response=await fetch(base+"/upload",{method:"POST",body,cache:"no-store",signal:AbortSignal.timeout(20000)});
  const result=await response.json();
  return NextResponse.json(result,{status:response.status,headers:noStore});
 }catch{return NextResponse.json({detail:"Document processing unavailable."},{status:503,headers:noStore});}
}
