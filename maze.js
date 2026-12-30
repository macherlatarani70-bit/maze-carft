function generateMaze(rows = 21, cols = 31) {
  rows = Math.max(9, Math.min(51, Number(rows) | 0));
  cols = Math.max(9, Math.min(51, Number(cols) | 0));
  if (rows % 2 === 0) rows++; if (cols % 2 === 0) cols++;
  const grid = Array.from({ length: rows }, () => Array(cols).fill(1));
  const start = { r: 1, c: 1 }, end = { r: rows - 2, c: cols - 2 };
  const stack = [start]; grid[start.r][start.c] = 0;
  const dirs = [[-2,0],[2,0],[0,-2],[0,2]];
  while (stack.length) {
    const cur = stack[stack.length - 1];
    const choices = dirs.map(([dr,dc]) => ({r:cur.r+dr,c:cur.c+dc,dr,dc}))
      .filter(p => p.r > 0 && p.r < rows-1 && p.c > 0 && p.c < cols-1 && grid[p.r][p.c] === 1);
    if (!choices.length) { stack.pop(); continue; }
    const next = choices[Math.floor(Math.random()*choices.length)];
    grid[cur.r + next.dr/2][cur.c + next.dc/2] = 0;
    grid[next.r][next.c] = 0; stack.push({r:next.r,c:next.c});
  }
  grid[start.r][start.c] = 0; grid[end.r][end.c] = 0;
  return { grid, start, end, rows, cols };
}
function solveMaze(maze, algorithm = 'bfs') {
  const {grid,start,end} = maze, rows=grid.length, cols=grid[0].length;
  const key = p => `${p.r},${p.c}`, dirs=[[1,0],[-1,0],[0,1],[0,-1]];
  const open=[{...start}], came=new Map(), cost=new Map([[key(start),0]]), visited=[];
  const heuristic=p=>Math.abs(p.r-end.r)+Math.abs(p.c-end.c);
  while(open.length) {
    let idx=0;
    if (algorithm==='astar') for(let i=1;i<open.length;i++) if((cost.get(key(open[i]))+heuristic(open[i]))<(cost.get(key(open[idx]))+heuristic(open[idx]))) idx=i;
    const cur=algorithm==='dfs'?open.pop():open.splice(idx,1)[0];
    const ck=key(cur); visited.push(cur);
    if(cur.r===end.r&&cur.c===end.c) {
      const path=[cur]; let k=ck; while(came.has(k)){const p=came.get(k);path.push(p);k=key(p);} path.reverse();
      return {path,visited,algorithm,found:true};
    }
    for(const [dr,dc] of dirs){const n={r:cur.r+dr,c:cur.c+dc},nk=key(n); if(n.r<0||n.r>=rows||n.c<0||n.c>=cols||grid[n.r][n.c]===1||cost.has(nk))continue; cost.set(nk,cost.get(ck)+1);came.set(nk,cur);open.push(n);}
  }
  return {path:[],visited,algorithm,found:false};
}
module.exports={generateMaze,solveMaze};
