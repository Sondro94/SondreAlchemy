
const BASE_URL = "https://alchemy-kd0l.onrender.com";

async function main() {
    const startRes = await fetch(`${BASE_URL}/start`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: "student@school.edu",
            nick: "Cypher",
            pin: "1234"
        })
    });

    const startData = await startRes.json();
    const token = startData.token;

    console.log(token);
}


main();
