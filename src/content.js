export const initialPortfolio = {
  name: 'SAHIL JADHAV', role: 'DEVELOPER / DIGITAL BUILDER', location: 'INDIA · AVAILABLE FOR SELECT PROJECTS',
  headline: 'IMPOSSIBLE\nIS JUST\nA START.', intro: 'I build bold digital experiences, useful tools and products that turn ambitious ideas into something real. Less talk. More building.',
  accent: '#ff3038', email: 'hello@sahil.dev', availability: 'OPEN TO OPPORTUNITIES',
  stats: [{value:'06+',label:'THINGS IN PROGRESS'},{value:'100%',label:'BUILDING ENERGY'},{value:'∞',label:'IDEAS TO SHIP'}],
  projects: [
    {number:'01',name:'PDF STUDIO',type:'OFFLINE ANDROID TOOLKIT',description:'A privacy-first PDF workspace designed to make everyday document work fast and dependable.'},
    {number:'02',name:'ERP SYSTEM',type:'BUSINESS OPERATIONS',description:'A connected workspace for managing the moving parts of a growing business.'},
    {number:'03',name:'WEB EXPERIENCES',type:'DESIGN + DEVELOPMENT',description:'Experiments in bold typography, useful interactions and expressive digital interfaces.'}
  ],
  skills: ['FRONTEND DEVELOPMENT','ANDROID DEVELOPMENT','UI / UX THINKING','PROBLEM SOLVING','PRODUCT BUILDING','CONTINUOUS LEARNING'],
  sections: ['hero','about','stats','projects','toolkit','contact']
};
export function clonePortfolio(data=initialPortfolio){ return JSON.parse(JSON.stringify(data)); }
