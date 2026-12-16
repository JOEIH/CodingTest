function solution(s) {
    const recordLast = new Map();
    return [...s].map((ch, i) => {
        const result = recordLast.has(ch) ? i - recordLast.get(ch) : -1;
        recordLast.set(ch, i);
        return result;
    });
}