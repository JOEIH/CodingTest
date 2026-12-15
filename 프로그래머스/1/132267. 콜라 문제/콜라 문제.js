function solution(a, b, n) {
    let empty = n;
    let answer = 0;
    
    while (empty >= a) {
        const received = Math.floor(empty / a) * b;
        empty = received + empty % a;
        answer += received;
    }
    
    return answer;
}