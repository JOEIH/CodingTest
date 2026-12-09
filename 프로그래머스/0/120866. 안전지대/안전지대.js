function solution(board) {
    let answer = 0;
    const n = board.length;
    const dx = [-1, -1, -1, 0, 0, 1, 1, 1];
    const dy = [-1, 0, 1, -1, 1, -1, 0, 1];
    
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++){
            if (board[i][j] === 1) {
                for (let k = 0; k < 8; k++) {
                    let nx = dx[k] + i;
                    let ny = dy[k] + j;
                    
                    if (nx >= 0 && nx < n && ny >= 0 && ny < n) {
                        board[nx][ny] = board[nx][ny] === 1 ? 1 : 2;
                    }
                }
            }
        }
    }
    
    answer = board.reduce((acc, cur) => acc + cur.filter(y => y === 0).length, 0)
    
    return answer;
}