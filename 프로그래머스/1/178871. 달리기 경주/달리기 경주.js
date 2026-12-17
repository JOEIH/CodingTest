function solution(players, callings) {
    const answer = Array(players.length).fill('');
    const map = new Map(players.map((v, i) => [v, i]));
    
    for (const i of callings) {
        const prev = players[map.get(i) - 1];
        players[map.get(i) - 1] = i;
        players[map.get(i)] = prev; 
        map.set(i, map.get(i) - 1);
        map.set(prev, map.get(prev) + 1);
    }
    
    for (const [name, rank] of map) {
        answer[rank] = name;
    }
 
    return answer;
}