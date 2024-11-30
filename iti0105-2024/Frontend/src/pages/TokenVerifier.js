const GetToken = () => {
    const tokenString = sessionStorage.getItem('token');
    if (!tokenString) return "";
    try {
        const tokens = JSON.parse(tokenString);
        return tokens['token'] || "";
    } catch {
        return "";
    }
};
const RemoveToken = () => {
    sessionStorage.removeItem('token')
}
const SaveToken = (givenToken) => {
    console.log(givenToken)
    if (!givenToken) return;
    sessionStorage.setItem('token', JSON.stringify({ token: givenToken }));
};
const VerifyToken = async (token) => {
    const serviceAddress = "http://127.0.0.1:8080/";
    const TestValue = false; // the value has to be false for tokens to work
    if (!token || token.length !== 50) {
        return TestValue;
    }
    try {
        const response = await fetch(`${serviceAddress}nexus/0`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                "operation": 'token_auth',
                "token" : token,
            }),
        });
        if (!response.ok) {
            console.error('Failed to connect to server.');
            return TestValue;
        }
        const data = await response.json();
        if (data.result === "approved") {
            console.log("Token verified successfully");
            return true
        } else {
            console.log("Token verification failed");
            return TestValue
        }
    } catch (error) {
        console.error('An error occurred while verifying the token:', error);
        return TestValue
    }
};
export {VerifyToken, GetToken, SaveToken, RemoveToken};