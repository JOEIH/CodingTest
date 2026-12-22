function solution(s)
{
    const bucket = [];
    
    for (const ch of s) {
        const last = bucket.at(-1);
        if (ch !== last) {
            bucket.push(ch);
        } else {
            bucket.pop();
        }
    }
    
    return bucket.length === 0 ? 1 : 0;
}