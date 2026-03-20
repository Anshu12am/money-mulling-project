function analyzeGraph(transactions) {
  const accounts = {};
  const adjacency = {};
  const links = [];

  // Build graph
  transactions.forEach((tx) => {
    const { sender, receiver, amount } = tx;

    links.push({ source: sender, target: receiver, value: amount });

    // Sender
    if (!accounts[sender]) {
      accounts[sender] = {
        accountId: sender,
        totalIn: 0,
        totalOut: 0,
        inCount: 0,
        outCount: 0,
        riskScore: 0,
        patterns: [],
        suspicious: false
      };
      adjacency[sender] = [];
    }

    accounts[sender].totalOut += amount;
    accounts[sender].outCount += 1;
    adjacency[sender].push(receiver);

    // Receiver
    if (!accounts[receiver]) {
      accounts[receiver] = {
        accountId: receiver,
        totalIn: 0,
        totalOut: 0,
        inCount: 0,
        outCount: 0,
        riskScore: 0,
        patterns: [],
        suspicious: false
      };
      adjacency[receiver] = [];
    }

    accounts[receiver].totalIn += amount;
    accounts[receiver].inCount += 1;
  });

  const suspiciousAccounts = [];

  // Risk analysis
  Object.keys(accounts).forEach((acc) => {
    const data = accounts[acc];
    let score = 0;
    const patterns = [];

    // Fan-Out
    if (data.outCount >= 5) {
      score += 40;
      patterns.push("Fan-Out");
    }

    // Fan-In
    if (data.inCount >= 5) {
      score += 40;
      patterns.push("Fan-In");
    }

    // Pass-through
    if (
      data.totalIn > 0 &&
      data.totalOut > 0 &&
      Math.abs(data.totalIn - data.totalOut) < 100
    ) {
      score += 30;
      patterns.push("Pass-Through");
    }

    // Cycle Detection
    if (detectCycle(acc, adjacency, new Set())) {
      score += 30;
      patterns.push("Cycle");
    }

    const suspicious = score >= 50;

    if (suspicious) {
      suspiciousAccounts.push({
        accountId: acc,
        riskScore: score,
        patterns
      });
    }

    data.riskScore = score;
    data.patterns = patterns;
    data.suspicious = suspicious;
  });

  // Cycle function
  function detectCycle(node, adjacency, visited) {
    if (visited.has(node)) return true;

    visited.add(node);
    const neighbors = adjacency[node] || [];

    for (let next of neighbors) {
      if (detectCycle(next, adjacency, visited)) {
        return true;
      }
    }

    visited.delete(node);
    return false;
  }

  // Fraud Rings
  const fraudRings = suspiciousAccounts.map((acc, index) => ({
    ring_id: `RING_${index + 1}`,
    member_accounts: [acc.accountId],
    pattern_type: acc.patterns.join(", "),
    risk_score: acc.riskScore
  }));

  // Summary
  const summary = {
    total_accounts: Object.keys(accounts).length,
    suspicious_accounts: suspiciousAccounts.length,
    total_transactions: transactions.length
  };

  // FINAL RETURN (Most important)
  return {
    accountDetails: accounts,
    suspiciousAccounts,
    fraudRings,
    links,
    summary
  };
}

module.exports = analyzeGraph;