#include "TokenManager.h"
#include <ctime>
#include <queue>
#include <string>
#include <random>
#include <set>
#include <map>
using namespace std;
set<string> tokens;
map<string, string> whois;
queue<pair<string, time_t>> token_times;
string random_token() {
    const string alp = "0123456789qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM!@#$%^&*()_+{}:?><~|";
    thread_local mt19937 rg{random_device{}()};
    thread_local uniform_int_distribution<string::size_type> roll(0, alp.size()-1);
    string token;
    for (int i = 0; i < 50; i++) {
        token.push_back(alp[roll(rg)]);
    }
    return token;
}
void remove_expired_tokens() {
    const time_t now = time(nullptr);
    while(!tokens.empty()) {
        if (now - token_times.front().second > 60*60*2) { // after 2 hours, a token expires
            tokens.erase(token_times.front().first);
            whois.erase(token_times.front().first);
            token_times.pop();
        } else {
            break;
        }
    }
}
string who_owns_token(const string &token) {
    if (whois.contains(token)) {
        return whois[token];
    }
    return "";
}
void remove_specific_token(const string &token) {
    tokens.erase(token);
    whois.erase(token);
}
string create_token(const string &email) {
    remove_expired_tokens();
    string token = random_token();
    while(tokens.contains(token)) {
        token = random_token();
    }
    whois[token] = email;
    tokens.insert(token);
    token_times.emplace(token, time(nullptr));
    return token;
}
bool authenticate_token(const string& token) {
    remove_expired_tokens();
    if (tokens.contains(token)) {
        return true;
    }
    return false;
}