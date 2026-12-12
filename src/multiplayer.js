import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY, ROOM_ID } from './config.js';

export class Collaboration {
  constructor({ onCursors=()=>{}, onRemoteState=()=>{}, onStatus=()=>{} }={}) {
    Object.assign(this,{onCursors,onRemoteState,onStatus}); this.client=null; this.channel=null; this.userId=crypto.randomUUID(); this.name=`Guest-${this.userId.slice(0,4)}`; this.cursors={};
  }
  get configured(){ return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY); }
  async connect(name='Guest') {
    if (!this.configured) { this.onStatus('Setup required'); return false; }
    this.name=name.trim() || this.name;
    this.client=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
    this.channel=this.client.channel(`portfolio:${ROOM_ID}`,{config:{presence:{key:this.userId},broadcast:{self:false}}});
    this.channel.on('presence',{event:'sync'},()=>{ const state=this.channel.presenceState(); this.onCursors(Object.values(state).flat().filter(p=>p.userId!==this.userId)); });
    this.channel.on('broadcast',{event:'cursor'},({payload})=>{ if(payload.userId!==this.userId){ this.cursors[payload.userId]=payload; this.onCursors(Object.values(this.cursors)); } });
    this.channel.on('broadcast',{event:'document'},({payload})=>{ if(payload.userId!==this.userId) this.onRemoteState(payload.state); });
    const status=await new Promise(resolve=>this.channel.subscribe(async s=>{ this.onStatus(s); if(s==='SUBSCRIBED'){ await this.channel.track({userId:this.userId,name:this.name,joinedAt:new Date().toISOString()}); resolve(true); } if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'){resolve(false);} }));
    return status;
  }
  cursor(x,y){ if(this.channel) this.channel.send({type:'broadcast',event:'cursor',payload:{userId:this.userId,name:this.name,x,y,color:'#ff686d'}}); }
  publish(state){ if(this.channel) this.channel.send({type:'broadcast',event:'document',payload:{userId:this.userId,state}}); }
  async disconnect(){ if(this.channel) await this.client.removeChannel(this.channel); this.channel=null; }
}
