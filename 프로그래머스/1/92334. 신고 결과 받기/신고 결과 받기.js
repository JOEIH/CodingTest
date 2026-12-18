function solution(id_list, report, k) {
    const reportedCount = [];
    const idMap = new Map(id_list.map(name => [name, {rp: new Set(), rpCnt: 0}]));
    
    for (const reported of report) {
        const reportUser = reported.split(' ')[0];
        const reportedUser = reported.split(' ')[1];
        const rp = idMap.get(reportUser);
        const rptd = idMap.get(reportedUser);
        if(!rp.rp.has(reportedUser)) rptd.rpCnt += 1;
        rp.rp.add(reportedUser);
    }

    return id_list.map(name => {
        let cnt = 0;
        for (const rpt of idMap.get(name).rp) {
            if (idMap.get(rpt).rpCnt >= k) cnt += 1;
        }
        return cnt;
    })
}