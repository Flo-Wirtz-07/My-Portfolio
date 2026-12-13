import fs from 'node:fs/promises';
const year=new Date().getUTCFullYear();
async function main(){
 const response=await fetch('https://leetcode.com/graphql/',{
 method:'POST',headers:{'Content-Type':'application/json','Referer':'https://leetcode.com/u/Flo_Wirtz_07/'},
 body:JSON.stringify({query:'query Activity($username: String!, $year: Int!) { matchedUser(username: $username) { userCalendar(year: $year) { submissionCalendar } submitStatsGlobal { acSubmissionNum { difficulty count } } } }',variables:{username:'Flo_Wirtz_07',year}})
 });
 if(!response.ok)throw Error('LeetCode HTTP '+response.status);
 const result=await response.json();
 const user=result.data?.matchedUser;
 if(result.errors?.length||!user?.userCalendar)throw Error('LeetCode calendar unavailable');
 const raw=JSON.parse(user.userCalendar.submissionCalendar);
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid calendar');
 const days=Object.entries(raw).map(([t,n])=>({date:new Date(Number(t)*1000).toISOString().slice(0,10),count:Number(n)})).filter(d=>d.date.startsWith(String(year)));
 if(days.some(d=>!Number.isFinite(d.count)||d.count<0))throw Error('Invalid counts');
 const stats=[{label:'Submissions',value:days.reduce((n,d)=>n+d.count,0)},{label:'Active days',value:days.filter(d=>d.count>0).length}];
 const solved=user.submitStatsGlobal?.acSubmissionNum?.find(d=>d.difficulty==='All')?.count;
 if(typeof solved==='number')stats.push({label:'Problems solved (all time)',value:solved});
 await fs.mkdir('public/activity',{recursive:true});
 await fs.writeFile('public/activity/leetcode-'+year+'.json',JSON.stringify({days,stats,updatedAt:new Date().toISOString()},null,2)+'\n');
 console.log('LeetCode snapshot saved for '+year);
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
