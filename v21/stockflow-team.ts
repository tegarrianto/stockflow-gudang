// StockFlow 2.7.1 | Supabase Edge Function: stockflow-team
// Login has no user token. This handler authenticates every privileged request.
import { createClient } from 'npm:@supabase/supabase-js@2'
const origin='https://tegarrianto.github.io'
const cors={
 'Access-Control-Allow-Origin':origin,
 'Access-Control-Allow-Headers':'authorization, apikey, x-client-info, content-type',
 'Access-Control-Allow-Methods':'POST, OPTIONS',
 'Cache-Control':'no-store',
 'Content-Type':'application/json'
}
const reply=(data:object,status=200)=>new Response(JSON.stringify(data),{status,headers:cors})
const fail=(status:number,error:string)=>reply({error},status)
const uname=(s:unknown)=>typeof s==='string'&&/^[a-z0-9][a-z0-9._-]{2,23}$/.test(s)
const options={auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}}
const url=Deno.env.get('SUPABASE_URL')!
function getKey(bundle:string,legacy:string){
 const value=JSON.parse(Deno.env.get(bundle)||'{}').default||Deno.env.get(legacy)
 if(!value)throw Error('Missing project key')
 return value
}
Deno.serve(async (req:Request)=>{
 if(req.method==='OPTIONS')return new Response('ok',{headers:cors})
 if(req.method!=='POST')return fail(405,'method')
 if(req.headers.get('Origin')&&req.headers.get('Origin')!==origin)return fail(403,'access')
 if(!req.headers.get('content-type')?.includes('application/json')||Number(req.headers.get('content-length'))>4096)return fail(400,'invalid')
 try{
  const raw=await req.text()
  if(raw.length>4096)return fail(400,'invalid')
  const body=JSON.parse(raw)
  const {action,username,password,name,role,active,id,version}=body
  const admin=createClient(url,getKey('SUPABASE_SECRET_KEYS','SUPABASE_SERVICE_ROLE_KEY'),options)
  if(action==='ping'){
   const {error}=await admin.from('profiles').select('sf_username,sf_active,sf_version').limit(1)
   return error?fail(503,'schema'):reply({ready:true})
  }
  if(action==='login'){
   const denied=()=>fail(401,'login')
   if(!uname(username)||typeof password!=='string'||!password||password.length>1024)return denied()
   const {data:uid,error}=await admin.rpc('sf271_login',{p_username:username})
   if(error)return fail(503,'schema')
   if(!uid)return denied()
   const account=await admin.auth.admin.getUserById(uid)
   const email=account.data?.user?.email
   if(account.error||!email)return denied()
   const client=createClient(url,getKey('SUPABASE_PUBLISHABLE_KEYS','SUPABASE_ANON_KEY'),options)
   const result=await client.auth.signInWithPassword({email,password})
   if(result.error?.status===429)return fail(429,'limit')
   const session=result.data?.session
   if(result.error||!session||session.user.id!==uid)return denied()
   const current=await admin.from('profiles').select('user_id').eq('user_id',uid).eq('sf_active',true).eq('sf_username',username).maybeSingle()
   if(current.error||!current.data)return denied()
   return reply({access_token:session.access_token,refresh_token:session.refresh_token})
  }
  if(!['create','edit'].includes(action))return fail(400,'invalid')
  const token=(req.headers.get('Authorization')||'').match(/^Bearer ([^\s]+)$/i)?.[1]
  if(!token)return fail(403,'access')
  const auth=await admin.auth.getUser(token)
  const actor=auth.data?.user?.id
  if(auth.error||!actor)return fail(403,'access')
  const check=await admin.from('profiles').select('role,sf_active').eq('user_id',actor).maybeSingle()
  if(check.error||!check.data?.sf_active||check.data.role!=='leader')return fail(403,'access')
  if(typeof name!=='string'||!name.trim()||name.length>60||/[\u0000-\u001f\u007f]/.test(name)||
     !(uname(username)||(action==='edit'&&username===null)))return fail(400,'invalid')
  let target=id
  if(action==='create'){
   if(typeof password!=='string'||password.length<10||new TextEncoder().encode(password).length>72||!password.trim())return fail(400,'password')
   const prior=await admin.from('profiles').select('user_id').eq('sf_username',username).maybeSingle()
   if(prior.error)return fail(503,'schema')
   if(prior.data)return fail(409,'duplicate')
   // This address is a random internal Auth identifier, never a member's mailbox.
   const created=await admin.auth.admin.createUser({email:crypto.randomUUID()+'@stockflow.invalid',password,email_confirm:true})
   if(created.error||!created.data?.user)return fail(400,created.error?.code==='weak_password'?'password':'create')
   target=created.data.user.id
  }else if(typeof id!=='string'||!Number.isInteger(version)||version<0||!['leader','staff'].includes(role)||typeof active!=='boolean')return fail(400,'invalid')
  const insert=action==='create'
  const result=await admin.rpc('sf271_member',{
   p_actor:actor,p_target:target,p_version:insert?null:version,p_name:name.trim(),p_username:username,
   p_role:insert?'staff':role,p_active:insert?true:active
  })
  if(result.error){
   // Only clean up this request's new Auth identity after a confirmed rollback.
   if(insert&&['23505','P0001','23514'].includes(result.error.code))await admin.auth.admin.deleteUser(target)
   if(result.error.code==='23505')return fail(409,'duplicate')
   if(result.error.code==='P0001')return fail(409,'conflict')
   return fail(503,'save')
  }
  return reply({saved:true})
 }catch{return fail(500,'save')}
})
