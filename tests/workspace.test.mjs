import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyWorkspace, isWorkspace, localDate, offsetDate, prettyTime, routineDue, removeLegacyExamples } from '../lib/workspace.ts';

test('new workspaces contain only user input', () => {
  const workspace=emptyWorkspace();
  assert.equal(isWorkspace(workspace),true);
  assert.equal(workspace.name,'');
  assert.equal(workspace.sample,false);
  for(const list of [workspace.tasks,workspace.goals,workspace.notes,workspace.routines]) assert.equal(list.length,0);
});

test('legacy cleanup retains user entries and removes bundled examples', () => {
  const legacy={...emptyWorkspace('Alex'),sample:true,introCompleted:true,
    tasks:[{id:'t1',title:'Morning reading',date:localDate(),time:'08:00',done:true,goalId:'',priority:'Normal'},
      {id:'mine',title:'My task',date:localDate(),time:'',done:false,goalId:'g1',priority:'Normal'}],
    goals:[{id:'g1',title:'Build my creative portfolio',description:'Bring my best projects together in one place.',milestones:[
      {id:'m1',title:'Gather past projects',done:true},{id:'m2',title:'Draft case studies',done:true},
      {id:'m3',title:'Design the portfolio',done:false},{id:'m4',title:'Publish and share',done:false}]}]};
  const cleaned=removeLegacyExamples(legacy);
  assert.equal(cleaned.name,'');
  assert.equal(cleaned.introCompleted,false);
  assert.equal(cleaned.sample,false);
  assert.equal(cleaned.goals.length,0);
  assert.equal(cleaned.tasks.length,1);
  assert.equal(cleaned.tasks[0].title,'My task');
  assert.equal(cleaned.tasks[0].goalId,'');
  assert.equal(isWorkspace(cleaned),true);
});

test('date arithmetic uses local calendar dates', () => {
  assert.equal(offsetDate(1,'2026-12-31'),'2027-01-01');
  assert.equal(offsetDate(-1,'2026-03-01'),'2026-02-28');
  assert.equal(offsetDate(0),localDate());
  assert.equal(routineDue({days:[1]},'2026-12-21'),true);
});

test('formats optional time', () => {
  assert.equal(prettyTime(''),'Any time');
  assert.equal(prettyTime('00:05'),'12:05 AM');
  assert.equal(prettyTime('14:30'),'2:30 PM');
});

test('rejects malformed and dangling imported records', () => {
  const invalid={...emptyWorkspace(),tasks:[{id:'a',title:'Task',date:'',time:'',done:false,goalId:'missing',priority:'Normal'}]};
  assert.equal(isWorkspace(invalid),false);
  assert.equal(isWorkspace({...emptyWorkspace(),notes:[null]}),false);
  assert.equal(isWorkspace({...emptyWorkspace(),tasks:[null]}),false);
  assert.equal(isWorkspace(null),false);
});
