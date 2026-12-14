function solution(participant, completion) {
    const map = new Map();
    let answer = '';
    
    for (let i of participant) {
        map.set(i, (map.get(i) || 0) + 1);
    }
    
    for (let j of completion) {
        map.set(j, map.get(j) - 1);
    }
    
    for (let [key, value] of map) {
        if (value > 0) answer = key;
    }
    
    return answer;
}