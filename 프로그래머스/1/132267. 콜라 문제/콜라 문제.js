function solution(a, b, n) {
    let new_b = 0;
    let empty = n;
    let answer = 0;
    
    while (empty >= a) {
        new_b = Math.floor(empty / a) * b;
        empty = new_b + empty % a;
        answer += new_b;
    }
    
    return answer;
}