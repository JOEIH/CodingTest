function solution(players, callings) {
    const rank = new Map(players.map((name, i) => [name, i]));
    
    for (const name of callings) {
        const i = rank.get(name);
        const front = players[i - 1];
        
        [players[i - 1], players[i]] = [name, front];
        rank.set(name, i - 1);
        rank.set(front, i);
    }

    return players;
}