function solution(s) {
    const answer = [];
    
    for (let i = 0; i < s.length; i++) {
        let nearIndex = s.slice(0, i).lastIndexOf(s[i]);
        if (nearIndex === -1) answer.push(-1);
        else answer.push(i - nearIndex);
        
    }
    
    return answer;
}