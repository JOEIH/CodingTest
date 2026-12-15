function solution(d, budget) {
    const sorted = d.sort((a, b) => a - b);
    const answer = [];
    
    let cur = budget;
    for (let i of sorted) {
        if (cur >= i) {
            answer.push(i);
            cur -= i;
        }
    }
    
    return answer.length;
}