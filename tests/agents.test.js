import test from 'node:test';
import assert from 'node:assert/strict';
import { runBuildCommand } from '../src/agents.js';
import { initialPortfolio, clonePortfolio } from '../src/content.js';

test('headline command updates headline immutably',()=>{const before=clonePortfolio();const result=runBuildCommand(before,'set headline: BUILD FEARLESS');assert.equal(result.state.headline,'BUILD FEARLESS');assert.notEqual(result.state,before);assert.equal(before.headline,initialPortfolio.headline);});
test('accent command accepts six digit hex',()=>{const result=runBuildCommand(clonePortfolio(),'set accent: #12abef');assert.equal(result.state.accent,'#12abef');});
test('invalid accent does not mutate state',()=>{const before=clonePortfolio();const result=runBuildCommand(before,'set accent: red');assert.equal(result.state,before);});
test('add section inserts before contact and avoids duplicates',()=>{const result=runBuildCommand(clonePortfolio(),'add section: testimonials');assert.equal(result.state.sections.at(-1),'contact');assert.ok(result.state.sections.includes('testimonials'));const duplicate=runBuildCommand(result.state,'add section: testimonials');assert.equal(duplicate.state,result.state);});
test('reset restores starter sections',()=>{const result=runBuildCommand({...clonePortfolio(),headline:'changed'},'reset portfolio');assert.equal(result.state.headline,initialPortfolio.headline);});
test('unknown command returns actionable help',()=>{const result=runBuildCommand(clonePortfolio(),'make magic');assert.match(result.message,/not recognised/i);});
