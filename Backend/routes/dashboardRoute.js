const express = require("express");
const router = express.Router();
const Account = require("../models/accountModel");
const Transiction = require("../models/transictionModel");

router.get("/dashboard", async (req, res) => {
  try {
    const accounts = await Account.find();

    const suspiciousAccounts = accounts.filter(a => a.suspicious);

    const fraudRings = suspiciousAccounts.map((acc, index) => ({
      ring_id: `RING_${index + 1}`,
      member_accounts: [acc.accountId],
      pattern_type: acc.patterns.join(", "),
      risk_score: acc.riskScore
    }));

    const highestRisk = Math.max(
      ...accounts.map(a => a.riskScore),
      0
    );

    const avgRisk =
      accounts.length > 0
        ? accounts.reduce((sum, a) => sum + a.riskScore, 0) /
          accounts.length
        : 0;

    res.json({
      summary: {
        total_rings: fraudRings.length,
        total_accounts: accounts.length,
        highest_risk: highestRisk,
        avg_risk: avgRisk.toFixed(2)
      },
      fraudRings,
      suspiciousAccounts,
      links: [] // optional graph links
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Dashboard error" });
  }
});

module.exports = router;