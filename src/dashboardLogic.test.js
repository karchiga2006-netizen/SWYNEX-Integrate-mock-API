import test from "node:test";
import assert from "node:assert/strict";
import { getVisibleTickets } from "./dashboardLogic.js";
const sample = [
 {ticket_id:"T-02",subject:"Access",priority:"low",status:"closed",assignee:"Agent B"},
 {ticket_id:"T-01",subject:"Service",priority:"high",status:"open",assignee:"Agent A"},
 {ticket_id:"T-03",subject:"Invoice",priority:"medium",status:"open",assignee:"Agent A"}
];
test("filters by status and sorts by priority without mutating source", () => {
 const before = JSON.stringify(sample);
 const result = getVisibleTickets(sample,{search:"",status:"open",priority:"all",assignee:"all"},"priority","asc");
 assert.deepEqual(result.map(x=>x.ticket_id),["T-01","T-03"]);
 assert.equal(JSON.stringify(sample),before);
});
test("empty input returns an empty list", () => {
 assert.deepEqual(getVisibleTickets([],{search:"",status:"all",priority:"all",assignee:"all"}),[]);
});
test("unknown filter value returns no matches", () => {
 const result=getVisibleTickets(sample,{search:"",status:"unknown",priority:"all",assignee:"all"});
 assert.equal(result.length,0);
});
