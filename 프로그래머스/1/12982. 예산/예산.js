function solution(d, budget) {
    const sorted = d.sort((a, b) => a - b);
    let count = 0;
    
    let cur = budget;
    for (let i of sorted) {
        if (cur < i) break;
        count++;
        cur -= i;
    }
    
    return count;
}