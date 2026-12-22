function solution(board, moves) {
    let answer = 0; // 사라진 인형 개수
    const bucket = []; // 바구니
    
    for (const move of moves) {
        const col = move - 1;
        for (const row of board) {
            const target = row[col];
            if (target === 0) continue;
            
            row[col] = 0; // 공통: 인형 꺼내기
            if (bucket.at(-1) === target) {
                bucket.pop();
                answer += 2;
            } else {
                bucket.push(target);
            }
            break; // 하나 잡았으면 중단
        } 
    }
    
    return answer;
}