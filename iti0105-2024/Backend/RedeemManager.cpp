#include "RedeemManager.h"
#include <ctime>
#include <queue>
#include <string>
#include <random>
#include <set>
#include <map>
using namespace std;
map<string, set<string>> code_activation_accounts;
priority_queue<pair<int, string>> code_expirations;
string random_code() {
    const string alp = "0123456789QWERTYUIOPASDFGHJKLZXCVBNM";
    thread_local mt19937 rg{random_device{}()};
    thread_local uniform_int_distribution<string::size_type> roll(0, alp.size()-1);
    string code;
    for (int i = 0; i < 20; i++) {
        code.push_back(alp[roll(rg)]);
        if (i == 4 || i == 9 || i == 14) {
            code.push_back('-');
        }
    }
    return code;
}
void remove_expired_codes() {
    const time_t now = time(nullptr);
    while(!code_expirations.empty()) {
        if (-1*code_expirations.top().first <= now) {
            code_activation_accounts.erase(code_expirations.top().second);
            code_expirations.pop();
        } else {
            break;
        }
    }
}
string create_redeem_code(const int &hours, const int &minutes) {
    remove_expired_codes();
    string redeem_code = random_code();
    while(code_activation_accounts.contains(redeem_code)) {
        redeem_code = random_code();
    }
    code_activation_accounts[redeem_code] = {};
    code_expirations.emplace(-(time(nullptr)+hours*60*60+minutes*60), redeem_code);
    return redeem_code;
}
bool validate_redeem_code(const string &redeem_code) {
    remove_expired_codes();
    if (code_activation_accounts.contains(redeem_code)) {
        return true;
    }
    return false;
}
bool does_redeem_code_exist(const string &redeem_code) {
    remove_expired_codes();
    return code_activation_accounts.contains(redeem_code);
}
bool has_redeem_code_been_already_used(const string &redeem_code, const string &email) {
    remove_expired_codes();
    if (!code_activation_accounts.contains(redeem_code)) {
        return false;
    }
    return code_activation_accounts[redeem_code].contains(email);
}
bool redeem_redeem_code(const string &redeem_code, const string &email) {
    remove_expired_codes();
    if (!code_activation_accounts.contains(redeem_code)) {
        return false;
    }
    if (code_activation_accounts[redeem_code].contains(email)) {
        return false;
    }
    code_activation_accounts[redeem_code].insert(email);
    return true;
}