function solution(n) {
    let ternary = n.toString(3);
    let answer = '';
    
    for (let i = ternary.length - 1; i > -1; i--) {
        answer += ternary[i];
    }
    
    return parseInt(answer, 3);
}