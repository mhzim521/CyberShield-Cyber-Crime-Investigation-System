import {Database,Shield} from "lucide-react";
export function Top({title,sub,actions}){return <div className="top"><div><div className="eyebrow">CYBERSHIELD CONTROL CENTER</div><h1>{title}</h1><p>{sub}</p></div><div className="top-actions">{actions}<div className="secure"><Shield/> SECURE SESSION</div></div></div>}
export function Metric({title,value,icon:I}){return <div className="stat"><I/><small>{title}</small><strong>{value}</strong></div>}
export function PanelTitle({icon:I,text}){return <h3><I/> {text}</h3>}
export function Empty({text}){return <div className="empty-box"><Database/><span>{text}</span></div>}
export function Badge({t}){return <span className={"badge "+String(t).toLowerCase().replaceAll(" ","-")}>{t}</span>}
export function formatBytes(n){if(!n)return "0 B";const u=["B","KB","MB","GB"];let i=0,x=Number(n);while(x>=1024&&i<u.length-1){x/=1024;i++}return `${x.toFixed(i?1:0)} ${u[i]}`}
