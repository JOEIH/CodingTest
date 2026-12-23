function solution(friends, gifts) {
    const record = new Map(friends.map(v => [v, [ {}, 0 ]]))
    
    for (const i of gifts) {
        const [give, receive] = i.split(' ');
        const giveRecord = record.get(give);
        const receiveRecord = record.get(receive);
        
        // 준 기록 갱신
        giveRecord[0][receive] = (giveRecord[0][receive] ?? 0) + 1;
        // 받은 기록 갱신
        receiveRecord[1] += 1;
    }
    
    // 선물 지수 기록
    const level = new Map(friends.map(v => [v, Object.values(record.get(v)[0]).reduce((acc, cur) => acc + cur, 0) - record.get(v)[1]]));
    
    // 받을 선물 기록할 해시맵
    const received = new Map(friends.map(v => [v, 0]));
    
    // 받을 선물 개수 계산
    for (let i = 0; i < friends.length; i++) {
        const name = friends[i];
        const nameRecord = record.get(name); 
        
        for (let j = i + 1; j < friends.length; j++) {
            const p = friends[j];
            const pRecord = record.get(p);
            
            const gave = nameRecord[0][p] ?? 0;
            const got = pRecord[0][name] ?? 0;
            
            if (Object.hasOwn(nameRecord[0], p) === undefined || gave === got) {
                if (level.get(name) === level.get(p)) continue;
                const win = level.get(name) > level.get(p) ? name : p;
                received.set(win, (received.get(win) || 0) + 1);
                continue;
            }
            
            if (gave > got) {
                received.set(name, (received.get(name) || 0) + 1);
            } else {
                received.set(p, (received.get(p) || 0) + 1);
            }
        }
    } 
    
    return Math.max(...received.values());
}