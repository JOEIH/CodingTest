function solution(priorities, location) {
    const queue = priorities.map((v, i) => [v, i]);
    let order = 0;
    
    while (queue.length) {
        const [p, i] = queue.shift(); // 앞에서 꺼냄
        const max = Math.max(...queue.map(v => v[0]))
        
        if (p < max) {
            queue.push([p, i]);
        } else {
            order += 1;
            if (i === location) return order;
        }
    }
}