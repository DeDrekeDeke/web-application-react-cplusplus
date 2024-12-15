#include "ServerRequestFunctions.h"
#include "Database.h"
#include "TokenManager.h"
#include "CardManager.h"
#include "RedeemManager.h"
#include <string>
#include <iostream>
using namespace std;
string login(const string &email, const string &password) {
    if (email.empty() || password.empty() || !does_account_exist(email)) {
        return "error";
    }
    if (json login_json = read_from_credentials(email); login_json["password"] == password) {
        return create_token(email);
    }
    return "declined";
}
string sign_up(const string &email, const string &password, const string &nickname) {
    if (does_account_exist(email)) {
        return "error";
    }
    create_account(email, password, nickname);
    return "approved";
}
string token_authentication(const string &received_token) {
    if (authenticate_token(received_token)) {
        return "approved";
    }
    return "declined";
}
void logoff(const string &received_token) {
    remove_specific_token(received_token);
}
json fetch_from_inventory(const string &received_token, const string &collection) {
    const string email = who_owns_token(received_token);
    if (email.empty()) {
        return {};
    }
    return get_inventory(email, collection);
}
json get_account_info(const string &token) {
    const string email = who_owns_token(token);
    if (email.empty()) {
        return {};
    }
    json file = read_from_info(email);
    file["Karbux"] = read_from_bank(email);
    return file;
}
json buy_card_pack(const string &token, const string &collection, const int &rec_karbux) {
    const string email = who_owns_token(token);
    if (email.empty()) {
        return "error";
    }
    int karbux = read_from_bank(email);
    if (karbux != rec_karbux || karbux < 400) {
        // backend and frontend not in sync or the account does not have enough Karbux
        return "error";
    }
    karbux -= 400;
    write_to_bank(email, karbux);
    int co = 0; // for an infinite while loop to be finite
    vector<string> cards;
    while(cards.size() < 3 && co <= 105) {
        cards = random_card(email, collection);
        co++; // this should never get big hopefully...
    }
    add_to_inventory(email, collection, cards);
    json result;
    result["card1"] = cards[0];
    result["card2"] = cards[1];
    result["card3"] = cards[2];
    return result;
}
string sell_card(const string &token, const string& card, const int &quantity) {
    const string email = who_owns_token(token);
    if (email.empty() || quantity <= 1) {
        return "error";
    }
    string collection;
    for (const char i : card) {
        if (i == '-') {
            break;
        }
        collection.push_back(i);
    }
    if (json file = get_inventory(email, collection); !file.contains(card) || file[card] != quantity) {
        return "error";
    }
    delete_from_inventory(email, collection, {card});
    int karbux = read_from_bank(email);
    if (card[collection.size()+1] == 'C') {
        karbux += 50;
    } else if (card[collection.size()+1] == 'U') {
        karbux += 100;
    } else if (card[collection.size()+1] == 'R') {
        karbux += 200;
    } else if (card[collection.size()+1] == 'E') {
        karbux += 400;
    } else if (card[collection.size()+1] == 'L') {
        karbux += 800;
    }
    write_to_bank(email, karbux);
    return "success";
}
int get_karbux(const string &token) {
    const string email = who_owns_token(token);
    if (email.empty()) {
        return 0;
    }
    return read_from_bank(email);
}
string generate_redeem_code(const string &token, const int &hour, const int &minute) {
    const string email = who_owns_token(token);
    if (email.empty()) {
        return "error";
    }
    if (email != "aranti@taltech.ee" && email != "jopall@taltech.ee" && email != "riplun@taltech.ee") {
        return "error";
    }
    string redeem_code = create_redeem_code(hour, minute);
    return redeem_code;
}
string check_redeem_code(const string &token, const string &redeem_code) {
    const string email = who_owns_token(token);
    if (email.empty()) {
        return "error";
    }
    if (!validate_redeem_code(redeem_code)) {
        return "Incorrect code";
    }
    if (has_redeem_code_been_already_used(redeem_code, email)) {
        return "Code already used";
    }
    return "Code can be redeemed";
}
json open_card(const string &received_token, const string &redeem_code) {
    if (check_redeem_code(received_token, redeem_code) != "Code can be redeemed") {
        return "error";
    }
    const string email = who_owns_token(received_token);
    if (email.empty()) {
        return "error";
    }
    if (!redeem_redeem_code(redeem_code, email)) {
        return "error";
    }
    const string collection = random_collection();
    int co = 0; // for an infinite while loop to be finite
    vector<string> cards;
    while(cards.size() < 3 && co <= 105) {
        cards = random_card(email, collection);
        co++; // this should never get big hopefully...
    }
    add_to_inventory(email, collection, cards);
    json result;
    result["card1"] = cards[0];
    result["card2"] = cards[1];
    result["card3"] = cards[2];
    return result;
}
string admin_token_authentication(const string &received_token) {
    if (authenticate_token(received_token)) {
        if (const string email = who_owns_token(received_token); email == "aranti@taltech.ee" || email == "jopall@taltech.ee" || email == "riplun@taltech.ee") {
            return "approved";
        } else {
            return "declined";
        }
    }
    return "declined";
}