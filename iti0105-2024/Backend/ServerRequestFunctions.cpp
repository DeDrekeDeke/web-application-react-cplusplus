#include "ServerRequestFunctions.h"
#include "Database.h"
#include "TokenManager.h"
#include "CardManager.h"
#include <string>
#include <iostream>
using namespace std;
string login(const string& email, const string& password) {
    if (email.empty() || password.empty() || !does_account_exist(email)) {
        return "error";
    }
    if (json login_json = read_from_credentials(email); login_json["password"] == password) {
        return create_token(email);
    }
    return "declined";
}
string sign_up(const string& email, const string& password, const string& nickname) {
    if (does_account_exist(email)) {
        return "error";
    }
    create_account(email, password, nickname);
    return "approved";
}
string token_authentication(const string& received_token) {
    if (authenticate_token(received_token)) {
        return "approved";
    }
    return "declined";
}
void logoff(const string& received_token) {
    remove_specific_token(received_token);
}
json fetch_from_inventory(const string& received_token, const string& collection) {
    const string email = who_owns_token(received_token);
    if (email.empty()) {
        return {};
    }
    return get_inventory(email, collection);
}
string open_card(const string& received_token) {
    const string collection = random_collection();
    const string email = who_owns_token(received_token);
    if (email.empty()) {
        return "error";
    }
    const string card = random_card(email, collection);
    update_inventory(email, collection, card);
    return card;
}
json get_account_info(const string& token) {
    const string email = who_owns_token(token);
    if (email.empty()) {
        return {};
    }
    return read_from_info(email);
}