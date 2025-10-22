import Redis from "ioredis";

const redis = new Redis({ host: "127.0.0.1", port: 6379 });

redis.ping()
  .then((res) => {
    console.log("Redis response:", res); // should print "PONG"
    process.exit(0);
  })
  .catch((err) => {
    console.error("Redis error:", err);
    process.exit(1);
  });
