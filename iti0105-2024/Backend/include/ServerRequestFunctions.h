#pragma once
#include <string>
#include "json.hpp"
using namespace std;
using namespace nlohmann;
string login(const string& email, const string& password);
string sign_up(const string& email, const string& password, const string& nickname);
string token_authentication(const string& received_token);
void logoff(const string& received_token);
json fetch_from_inventory(const string& received_token, const string& collection);
json open_card(const string& received_token);
void create_account(const string &email, const string &password, const string &nickname);
json get_account_info(const string& token);
json buy_card_pack(const string &token, const string &collection, const int &rec_karbux);
string sell_card(const string &token, const string& card, const int &quantity);
int get_karbux(const string &token);
string generate_redeem_code(const string &token, const int &hour, const int &minute);
string check_redeem_code(const string &token, const string &redeem_code);
json open_card(const string &received_token, const string &redeem_code);
string admin_token_authentication(const string &received_token);
