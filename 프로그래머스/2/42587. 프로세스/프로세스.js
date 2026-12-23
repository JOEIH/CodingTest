function solution(priorities, location) {
    const withOrder = [...priorities].map((v, i) => [v, i]);
    let copy = withOrder;
    
    let order = 0;
    while (copy.length > 0) {
        const cur = copy[0];
        const max = Math.max(...copy.map(([v, i]) => v));
        let sliced = [...copy].slice(1);
        
        if (cur[0] < max) {
            copy = [...sliced, cur];
        } else {
            order += 1;
            if (cur[1] === location) break;
            copy = sliced;
        }
    }
    
    return order;
}