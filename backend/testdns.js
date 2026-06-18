const dns = require("dns");

dns.resolveSrv(
  "_mongodb._tcp.cluster0.aywxz9m.mongodb.net",
  (err, addresses) => {
    if (err) {
      console.error("DNS Error:", err);
    } else {
      console.log("SRV Records:");
      console.log(addresses);
    }
  }
);