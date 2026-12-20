const MOTHERDUCK_ACCOUNT_NAME = 'vercel_service_account';

function randomString(length = 16) {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const randomValues = new Uint32Array(length);
    crypto.getRandomValues(randomValues);

    return Array.from(randomValues)
        .map((x) => charset[x % charset.length])
        .join('');
}


export default async function createReadScalingToken(ttl_s: number) {
    if (ttl_s <= 0) {
        throw new Error("TTL must be greater than 0");
    }
    const response = await fetch(`https://api.motherduck.com/v1/users/${MOTHERDUCK_ACCOUNT_NAME}/tokens`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + process.env.MOTHERDUCK_TOKEN
        },
        body: JSON.stringify({
            name: randomString(),
            ttl: ttl_s,
            token_type: 'read_scaling'
        })
    });

    if (!response.ok) {
        throw new Error(`Creating a read scaling token failed with status ${response.status}`);
    }
    const data = await response.json();
    if (data.token_type !== 'read_scaling') {
        throw new Error(`Expected a read_scaling token but the API returned token_type ${data.token_type}`);
    }
    return data
};
