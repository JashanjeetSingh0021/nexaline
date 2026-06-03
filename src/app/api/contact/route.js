export async function POST(request){const body=await request.json().catch(()=>({}));console.log('Nexaline inquiry:',body);return Response.json({ok:true,message:'Inquiry received.'});}
